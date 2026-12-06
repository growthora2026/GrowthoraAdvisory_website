import { createClient } from "@sanity/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import DashboardClient from "./DashboardClient";

import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

const sanityClient = createClient({
  projectId: projectId || "x5yapanw",
  dataset: dataset || "production",
  useCdn: false,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_TOKEN,
});

export const revalidate = 0; // Disable cache to always fetch fresh leads

export default async function DashboardPage() {
  let session = await getServerSession(authOptions);
  let userRole = (session?.user as any)?.role;

  if (!userRole) {
    const cookieStore = await cookies();
    const tokenCookie =
      cookieStore.get("__Secure-next-auth.session-token")?.value ||
      cookieStore.get("next-auth.session-token")?.value;

    if (tokenCookie) {
      const secret = process.env.NEXTAUTH_SECRET || "growthora-dashboard-secret-key-change-in-prod";
      try {
        const decoded = await decode({ token: tokenCookie, secret });
        if (decoded?.role) {
          userRole = decoded.role as string;
        }
      } catch (err) {
        console.error("DashboardPage token decode error:", err);
      }
    }
  }

  userRole = userRole || "Viewer";


  // Fetch leads sorted by newest first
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

  return (
    <div className="w-full min-w-0">
      <div className="mb-4 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-ink mb-1 sm:mb-2">Leads Management</h1>
        <p className="text-xs sm:text-sm text-neutral-600">View and manage all incoming form submissions.</p>
      </div>

      <DashboardClient initialLeads={leads} userRole={userRole} />
    </div>
  );
}
