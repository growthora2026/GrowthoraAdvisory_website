import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { checkPhoneDailyLimit } from "@/lib/leadLimit";

export const dynamic = "force-dynamic";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "x5yapanw";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiToken = process.env.SANITY_API_TOKEN;

const sanityClient = createClient({
  projectId,
  dataset,
  useCdn: false,
  apiVersion: "2024-01-01",
  token: apiToken,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      profile,
      assessment,
      sourceUrl,
      botcheck,
    } = body;

    // 1. Honeypot check
    if (botcheck) {
      return NextResponse.json({ success: true, message: "Request received" });
    }

    if (!profile) {
      return NextResponse.json(
        { error: "Missing assessment profile data." },
        { status: 400 }
      );
    }

    const {
      clientName,
      businessName,
      mobile,
      email,
      entityType,
      businessStage,
      promoterCategory,
      sector,
      state,
      district,
      fundingPurpose,
      udyam,
      dpiit,
      gst,
      iec,
      gem,
      fssai,
      businessAge,
      annualTurnover,
      projectCost,
      website,
    } = profile;

    if (!clientName || !mobile) {
      return NextResponse.json(
        { error: "Name and mobile number are required." },
        { status: 400 }
      );
    }

    // Clean and validate Indian phone number
    const cleanPhone = String(mobile).replace(/\D/g, "").slice(-10);
    if (cleanPhone.length !== 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    // Email validation if provided
    const userEmail = email && typeof email === "string" && email.trim().length > 0
      ? email.trim()
      : `${cleanPhone}@lead.growthoraadvisory.com`;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (email && !emailRegex.test(userEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // 2. Rate limit check (max 3 submissions per day per phone)
    if (cleanPhone) {
      const limitResult = await checkPhoneDailyLimit(sanityClient, cleanPhone, 3);
      if (!limitResult.allowed) {
        return NextResponse.json(
          { error: limitResult.message },
          { status: 429 }
        );
      }
    }

    // 3. Format Top Schemes string
    const topSchemesSummary = assessment?.top15
      ? assessment.top15
          .slice(0, 5)
          .map((s: any, idx: number) => `${idx + 1}. ${s.name} [${s.status}] (${s.score}/${s.maxScore} pts)`)
          .join("\n")
      : "Not available";

    // 4. Build comprehensive readable dashboard message
    const formattedMessage = `[🏢 Company Scheme Eligibility Assessment Report]
• Applicant: ${clientName}
• Enterprise: ${businessName || "Not specified"}
• Entity Type: ${entityType || "N/A"} | Stage: ${businessStage || "N/A"}
• Promoter Category: ${promoterCategory || "General"}
• Industry / Sector: ${sector || "N/A"}
• Location: ${state || "N/A"}${district ? ` (District: ${district})` : ""}
• Operational History: ${businessAge || 0} Years
• Annual Turnover: ₹${Number(annualTurnover || 0).toLocaleString("en-IN")}
• Funding Goal: ₹${Number(projectCost || 0).toLocaleString("en-IN")} (${fundingPurpose || "General Funding"})
• Website: ${website || "N/A"}

📋 Existing Registrations:
• Udyam: ${udyam || "No"} | GST: ${gst || "No"} | DPIIT: ${dpiit || "No"}
• GeM: ${gem || "No"} | IEC: ${iec || "No"} | FSSAI: ${fssai || "No"}

📊 Calculated Eligibility Results:
• Overall Scheme Readiness Score: ${assessment?.overallReadiness ?? "N/A"}%
• Schemes Eligible NOW: ${assessment?.counts?.eligibleNow ?? 0}
• Schemes Eligible After Action: ${assessment?.counts?.afterAction ?? 0}
• Potential Extra Schemes: +${assessment?.potential?.additionalSchemes ?? 0}

🏆 Top 5 Matched Schemes:
${topSchemesSummary}`;

    // 5. Construct Sanity Lead Document
    const doc = {
      _type: "lead",
      formName: "Company Eligibility Checker Assessment",
      name: clientName,
      phone: cleanPhone,
      email: userEmail,
      company: businessName || `${clientName}'s Enterprise`,
      stage: businessStage || "Existing",
      sourceUrl: sourceUrl || "/check-your-elegibality",
      slug: "check-your-elegibality",
      message: formattedMessage,
      status: "New",
      submittedAt: new Date().toISOString(),
    };

    let leadId = null;
    if (apiToken) {
      const created = await sanityClient.create(doc);
      leadId = created._id;
    } else {
      console.warn("SANITY_API_TOKEN is not set. Lead logged locally:", doc);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Eligibility assessment details successfully saved.",
        leadId,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error saving eligibility assessment to Sanity:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to save assessment to Sanity." },
      { status: 500 }
    );
  }
}

