import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

const sanityClient = createClient({
  projectId: projectId || "your-project-id",
  dataset: dataset || "production",
  useCdn: false,
  apiVersion: "2024-01-01",
  token: apiToken, 
});

export async function POST(request: Request) {
  try {
    let session = await getServerSession(authOptions);
    let role = (session?.user as any)?.role;

    if (!role) {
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
          if (decoded?.role) {
            role = decoded.role as string;
          }
        } catch {
          // ignore
        }
      }
    }
    
    // Authorization Check
    if (role !== "Admin") {
      return NextResponse.json({ error: "Unauthorized. Admin role required." }, { status: 403 });
    }

    const { leadId, status } = await request.json();

    if (!leadId || !status) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    if (!apiToken) {
      return NextResponse.json({ error: "Server missing Sanity Token." }, { status: 500 });
    }

    // Update status in Sanity
    await sanityClient.patch(leadId).set({ status }).commit();

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error updating lead status:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error occurred." },
      { status: 500 }
    );
  }
}
