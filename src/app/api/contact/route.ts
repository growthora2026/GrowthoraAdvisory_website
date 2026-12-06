import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { checkPhoneDailyLimit } from "@/lib/leadLimit";

// Ensure required Sanity environment variables are present
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

const sanityClient = createClient({
  projectId: projectId || "your-project-id", // Will fallback if env is missing, but should be set
  dataset: dataset || "production",
  useCdn: false,
  apiVersion: "2024-01-01",
  token: apiToken, // Write access token required
});

export async function POST(request: Request) {
  try {
    const { name, phone, email, company, stage, message, formName, sourceUrl, slug, botcheck } = await request.json();

    // Check if submission comes from restricted consumer/welfare blog URLs (e.g. ration cards)
    const checkRestricted = (val?: string | null) => {
      if (!val) return false;
      const lower = val.toLowerCase();
      return ["tnpds-ration-card", "tnpds-status-check", "epds-telangana", "tnpds-status"].some((s) => lower.includes(s));
    };

    const referer = request.headers.get("referer");

    if (checkRestricted(sourceUrl) || checkRestricted(slug) || checkRestricted(referer)) {
      return NextResponse.json({ success: true, message: "Submissions disabled for this article." }, { status: 200 });
    }

    // 0. Bot Protection: Honeypot Check
    if (botcheck) {
      // If the honeypot field is filled out, silently drop it or return a generic success to trick the bot
      return NextResponse.json({ success: true, message: "Honeypot triggered" });
    }

    // 0.5 Bot Protection: Origin and Referer validation
    const origin = request.headers.get("origin");
    const host = request.headers.get("host") || "";
    
    // Most legitimate browser requests will have at least one of these
    if (!origin && !referer) {
      return NextResponse.json({ error: "Direct API access not allowed" }, { status: 403 });
    }

    // If host is available, verify the request comes from the same host
    if (host) {
      const hostWithoutPort = host.split(":")[0];
      const isValidOrigin = origin ? origin.includes(hostWithoutPort) : true;
      const isValidReferer = referer ? referer.includes(hostWithoutPort) : true;
      
      if (!isValidOrigin || !isValidReferer) {
        return NextResponse.json({ error: "Unauthorized request origin." }, { status: 403 });
      }
    }

    const fieldLabels: Record<string, string> = {
      formName: "Form",
      name: "Name",
      phone: "Mobile number",
      email: "Email address",
      company: "Company",
      stage: "Business stage",
      message: "Message",
      sourceUrl: "Source URL",
      slug: "Page",
    };
    const fieldErrors: Record<string, string> = {};
    const isNonEmptyString = (value: unknown) =>
      typeof value === "string" && value.trim().length > 0;

    if (!isNonEmptyString(formName)) {
      fieldErrors.formName = "is missing.";
    }

    const isNewsletter =
      formName === "Newsletter" ||
      formName === "Growthora Insights Newsletter";
    if (isNewsletter) {
      if (!isNonEmptyString(email)) fieldErrors.email = "is required.";
    } else {
      if (!isNonEmptyString(name)) fieldErrors.name = "is required.";
      if (!isNonEmptyString(phone)) fieldErrors.phone = "is required.";
      if (!isNonEmptyString(email)) fieldErrors.email = "is required.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (isNonEmptyString(email) && !emailRegex.test(email.trim())) {
      fieldErrors.email = "must be a valid email address.";
    }

    // Reject executable payloads and actual HTML tags, not ordinary comparison symbols.
    const containsMaliciousPayload = (value: unknown) => {
      if (typeof value !== "string" || !value) return false;
      const lower = value.toLowerCase();
      return (
        lower.includes("<script") || 
        lower.includes("<img") || 
        lower.includes("exec xp_cmdshell") ||
        lower.includes("javascript:") ||
        /<\/?[a-z][^>]*>/i.test(value)
      );
    };

    const fieldsToCheck: Record<string, unknown> = {
      name,
      phone,
      email,
      company,
      stage,
      message,
      sourceUrl,
      slug,
    };
    for (const [field, value] of Object.entries(fieldsToCheck)) {
      if (containsMaliciousPayload(value)) {
        fieldErrors[field] = "contains unsupported content.";
      }
    }

    if (Object.keys(fieldErrors).length > 0) {
      const details = Object.entries(fieldErrors)
        .map(([field, error]) => `${fieldLabels[field] || field} ${error}`)
        .join(" ");
      return NextResponse.json(
        { error: details, fieldErrors },
        { status: 400 }
      );
    }

    if (!apiToken) {
      console.error("Missing SANITY_API_TOKEN environment variable.");
      return NextResponse.json(
        { error: "Server configuration is incomplete. Missing Sanity Token." },
        { status: 500 }
      );
    }

    // 4. Check same-date rate limit for this phone number (max 2 entries per calendar day)
    if (phone) {
      const limitResult = await checkPhoneDailyLimit(sanityClient, phone, 2);
      if (!limitResult.allowed) {
        return NextResponse.json(
          { error: limitResult.message },
          { status: 429 }
        );
      }
    }

    // Create the lead document in Sanity
    const doc = {
      _type: 'lead',
      formName: formName || "Unknown Form",
      sourceUrl: sourceUrl || "Unknown Source",
      slug: slug || "",
      name: name || "Anonymous",
      phone: phone || "",
      email: email || "",
      company: company || "",
      stage: stage || "",
      message: message || "",
      submittedAt: new Date().toISOString(),
    };

    await sanityClient.create(doc);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error saving lead to Sanity:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error occurred." },
      { status: 500 }
    );
  }
}
