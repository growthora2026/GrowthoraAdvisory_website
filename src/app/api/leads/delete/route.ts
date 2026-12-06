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
  token: apiToken, // Write access token required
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

    const { ids, permanent } = await request.json();

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { error: "No lead IDs provided for deletion" },
        { status: 400 }
      );
    }

    const transaction = sanityClient.transaction();

    if (permanent === true) {
      console.log(`Starting permanent delete for ${ids.length} leads...`);
      ids.forEach((id: string) => {
        transaction.delete(id);
      });
    } else {
      console.log(`Starting soft delete for ${ids.length} leads...`);
      const nowIso = new Date().toISOString();
      ids.forEach((id: string) => {
        transaction.patch(id, (p) => p.set({ isDeleted: true, deletedAt: nowIso }));
      });
    }

    await transaction.commit();
    
    console.log(`Successfully processed deletion for ${ids.length} leads (permanent: ${Boolean(permanent)}).`);
    
    return NextResponse.json({ success: true, count: ids.length, softDeleted: !permanent });
  } catch (error: any) {
    console.error("Error bulk deleting leads:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  }
}
