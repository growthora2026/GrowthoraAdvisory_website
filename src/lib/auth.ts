import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

const sanityClient = createClient({
  projectId: projectId || "x5yapanw",
  dataset: dataset || "production",
  useCdn: false,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_TOKEN,
});

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Dashboard Login",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "admin@growthoraadvisory.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const cleanEmail = credentials.email.trim().toLowerCase();
        const cleanPassword = credentials.password.trim();

        const query = `*[_type == "dashboardUser" && (lower(email) == $email || email == $email)][0]`;
        const user = await sanityClient.fetch(query, { email: cleanEmail });

        if (user && user.password === cleanPassword) {
          return {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role || "Viewer"
          };
        }
        return null;
      }
    })
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 Days
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs without forcing NEXTAUTH_URL host
      if (url.startsWith("/")) return url;
      try {
        const parsed = new URL(url);
        if (
          parsed.origin === baseUrl ||
          parsed.hostname === "localhost" ||
          parsed.hostname.startsWith("192.168.") ||
          parsed.hostname.startsWith("10.") ||
          parsed.hostname.startsWith("172.") ||
          parsed.hostname.includes("growthora")
        ) {
          return url;
        }
      } catch {
        // invalid URL format, ignore
      }
      return "/dashboard";
    }
  },
  pages: {
    signIn: "/dashboard/login",
  },
  secret: process.env.NEXTAUTH_SECRET || "growthora-dashboard-secret-key-change-in-prod"
};

