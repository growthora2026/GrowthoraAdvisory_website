import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';
import { checkPhoneDailyLimit } from '@/lib/leadLimit';

// You need to ensure SANITY_API_TOKEN is added to .env.local
const client = createClient({
  projectId: 'x5yapanw', // Replaced with actual project id from previous logs
  dataset: 'production',
  apiVersion: '2023-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

export async function POST(req: Request) {
  try {
    if (!process.env.SANITY_API_TOKEN) {
      console.error("Missing SANITY_API_TOKEN. Cannot write to Sanity.");
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { name, phone, email, schemeName, slug, formName, message, sourceUrl, botcheck } = body;

    // Check if submission comes from restricted consumer/welfare blog URLs (e.g. ration cards)
    const checkRestricted = (val?: string | null) => {
      if (!val) return false;
      const lower = val.toLowerCase();
      return ["tnpds-ration-card", "tnpds-status-check", "epds-telangana", "tnpds-status"].some((s) => lower.includes(s));
    };

    const referer = req.headers.get("referer");

    if (checkRestricted(sourceUrl) || checkRestricted(slug) || checkRestricted(referer)) {
      return NextResponse.json({ success: true, message: "Submissions disabled for this article." }, { status: 200 });
    }

    // 0. Bot Protection: Honeypot Check
    if (botcheck) {
      return NextResponse.json({ success: true, message: "Enquiry submitted" }, { status: 201 }); // Trick the bot
    }

    // 0.5 Bot Protection: Origin and Referer validation
    const origin = req.headers.get("origin");
    const host = req.headers.get("host") || "";
    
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

    // 1. Bot Protection: Block malicious characters and payloads (XSS, SQLi)
    const containsMaliciousPayload = (text: string) => {
      if (!text) return false;
      const lower = text.toLowerCase();
      return (
        lower.includes("<script") || 
        lower.includes("<img") || 
        lower.includes("exec xp_cmdshell") ||
        lower.includes("javascript:") ||
        /[<>]/.test(text) // Block any HTML tags
      );
    };

    const allInputs = [name, phone, email, schemeName, slug, formName, message, sourceUrl].join(" ");
    if (containsMaliciousPayload(allInputs)) {
      return NextResponse.json({ error: "Invalid characters detected." }, { status: 400 });
    }

    // 2. Bot Protection: Validate Email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (email && !emailRegex.test(email)) {
       return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check same-date rate limit for this phone number (max 2 entries per calendar day)
    if (phone) {
      const limitResult = await checkPhoneDailyLimit(client, phone, 2);
      if (!limitResult.allowed) {
        return NextResponse.json(
          { error: limitResult.message },
          { status: 429 }
        );
      }
    }

    // Create the document in Sanity
    const doc = {
      _type: 'lead',
      formName: formName || (schemeName ? `Scheme Enquiry: ${schemeName}` : 'Scheme Enquiry'),
      sourceUrl: sourceUrl || 'https://growthoraadvisory.com/business-suchna',
      slug: slug || (schemeName ? schemeName.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "business-suchna"),
      name,
      phone,
      email,
      message: message || `Enquiry for Scheme: ${schemeName || 'Unknown Scheme'}`,
      status: 'New',
      submittedAt: new Date().toISOString(),
    };

    await client.create(doc);

    return NextResponse.json({ success: true, message: 'Enquiry submitted' }, { status: 201 });
  } catch (error: any) {
    console.error("Failed to submit enquiry:", error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
