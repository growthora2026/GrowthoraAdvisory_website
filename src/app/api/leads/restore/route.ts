import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// Ensure required Sanity environment variables are present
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

    if (role !== "Admin") {
      return NextResponse.json({ error: "Unauthorized. Admin role required." }, { status: 403 });
    }

    const { ids } = await request.json();

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { error: "No lead IDs provided for restoration" },
        { status: 400 }
      );
    }

    console.log(`Starting restore for ${ids.length} leads...`);

    const transaction = sanityClient.transaction();
    ids.forEach((id: string) => {
      transaction.patch(id, (p) => p.set({ isDeleted: false }).unset(["deletedAt"]));
    });

    await transaction.commit();

    console.log(`Successfully restored ${ids.length} leads.`);

    return NextResponse.json({ success: true, count: ids.length });
  } catch (error: any) {
    console.error("Error restoring leads:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  }
}
