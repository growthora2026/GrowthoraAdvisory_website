import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

const sanityClient = createClient({
  projectId: projectId || "x5yapanw",
  dataset: dataset || "production",
  useCdn: false,
  apiVersion: "2024-01-01",
  token: apiToken,
});

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    let session = await getServerSession(authOptions);

    if (!session) {
      const { cookies } = await import("next/headers");
      const cookieStore = await cookies();
      const tokenCookie =
        cookieStore.get("__Secure-next-auth.session-token")?.value ||
        cookieStore.get("next-auth.session-token")?.value;

      if (tokenCookie) {
        const { decode } = await import("next-auth/jwt");
        const secret = process.env.NEXTAUTH_SECRET || "growthora-dashboard-secret-key-change-in-prod";
        try {
          const decoded = await decode({ token: tokenCookie, secret });
          if (decoded?.email) {
            session = { user: decoded } as any;
          }
        } catch {
          // ignore
        }
      }
    }

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const leads = await sanityClient.fetch(`
      *[_type == "lead"] | order(submittedAt desc) {
        _id,
        formName,
        sourceUrl,
        name,
        phone,
        email,
        company,
        stage,
        message,
        status,
        submittedAt,
        isDeleted,
        deletedAt
      }
    `);

    return NextResponse.json({ success: true, leads }, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
        "Expires": "0"
      }
    });
  } catch (error: any) {
    console.error("Error fetching fresh leads:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to fetch leads" },
      { status: 500 }
    );
  }
}
