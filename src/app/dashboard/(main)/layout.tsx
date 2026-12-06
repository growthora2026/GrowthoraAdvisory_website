import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";
import DashboardNavWrapper from "./DashboardNavWrapper";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  let session = await getServerSession(authOptions);

  // Fallback: If getServerSession returns null due to origin / protocol / host mismatch on mobile LAN or HTTPS
  if (!session) {
    const cookieStore = await cookies();
    const tokenCookie =
      cookieStore.get("__Secure-next-auth.session-token")?.value ||
      cookieStore.get("next-auth.session-token")?.value;

    if (tokenCookie) {
      const secret = process.env.NEXTAUTH_SECRET || "growthora-dashboard-secret-key-change-in-prod";
      try {
        const decoded = await decode({ token: tokenCookie, secret });
        if (decoded && decoded.email) {
          session = {
            user: {
              name: (decoded.name as string) || "User",
              email: decoded.email as string,
              role: (decoded.role as string) || "Viewer",
            },
            expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          } as any;
        }
      } catch (err) {
        console.error("Layout token decode error:", err);
      }
    }
  }

  if (!session) {
    redirect("/dashboard/login");
  }

  const user = {
    name: session.user?.name || "User",
    email: session.user?.email || "",
    role: (session.user as any)?.role || "Viewer",
  };

  return (
    <DashboardNavWrapper user={user}>
      {children}
    </DashboardNavWrapper>
  );
}

