
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

function getAuthSecret() {
  const secret =
    process.env.NEXTAUTH_SECRET ||
    process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("NEXTAUTH_SECRET is missing");
  }

  return secret;
}

function getGoogleCredentials() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Google OAuth credentials are missing");
  }

  return { clientId, clientSecret };
}

export const authOptions = {
  secret: getAuthSecret(),

  adapter: PrismaAdapter(prisma),

  providers: [
    GoogleProvider(getGoogleCredentials()),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async session({ session, token }) {
      if (session?.user) {
        session.user.id = token?.sub;
      }

      return session;
    },
  },

  debug: false,
};

const handler = NextAuth(authOptions);

export default handler;

