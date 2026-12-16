
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

function getRequiredRuntimeEnv(name, aliases = []) {
  const value = [name, ...aliases]
    .map((key) => process.env[key])
    .find(Boolean);

  if (!value && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error(`${name} is missing from the runtime environment`);
  }

  return value || "";
}

function getAuthSecret() {
  return getRequiredRuntimeEnv("NEXTAUTH_SECRET", ["AUTH_SECRET"]);
}

function getGoogleCredentials() {
  return {
    clientId: getRequiredRuntimeEnv("GOOGLE_CLIENT_ID"),
    clientSecret: getRequiredRuntimeEnv("GOOGLE_CLIENT_SECRET"),
  };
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

