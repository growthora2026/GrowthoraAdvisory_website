import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { checkPhoneDailyLimit } from "@/lib/leadLimit";

export const dynamic = "force-dynamic";

// Sanity configuration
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
      fullName,
      phone,
      email,
      city,
      companyName,
      selectedNeed,
      businessStage,
      businessType,
      turnover,
      requirement,
      sourceUrl,
      botcheck,
    } = body;

    // Honeypot bot protection
    if (botcheck) {
      return NextResponse.json({ success: true, message: "Request received" });
    }

    if (!fullName || !phone || !email) {
      return NextResponse.json(
        { error: "Name, phone, and email are required." },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Check same-date rate limit for this phone number (max 2 entries per calendar day)
    if (phone) {
      const limitResult = await checkPhoneDailyLimit(sanityClient, phone, 2);
      if (!limitResult.allowed) {
        return NextResponse.json(
          { error: limitResult.message },
          { status: 429 }
        );
      }
    }

    const doc = {
      _type: "lead",
      formName: "Consultation Wizard (Talk to Expert)",
      name: fullName,
      phone: phone,
      email: email,
      city: city || "",
      company: companyName || "",
      stage: businessStage || "",
      businessType: businessType || "",
      turnover: turnover || "",
      selectedNeed: selectedNeed || "",
      requirement: requirement || "",
      sourceUrl: sourceUrl || "/industries",
      message: `Need: ${selectedNeed || "N/A"} | Stage: ${businessStage || "N/A"} | Type: ${businessType || "N/A"} | Turnover: ${turnover || "N/A"} | Goal: ${requirement || "N/A"} | City: ${city || "N/A"}`,
      status: "New",
      submittedAt: new Date().toISOString(),
    };

    if (apiToken) {
      await sanityClient.create(doc);
    } else {
      console.warn("SANITY_API_TOKEN not found in environment, logged consultation lead:", doc);
    }

    return NextResponse.json({ success: true, message: "Consultation booked successfully" }, { status: 201 });
  } catch (error: any) {
    console.error("Error submitting consultation to Sanity:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error occurred." },
      { status: 500 }
    );
  }
}
