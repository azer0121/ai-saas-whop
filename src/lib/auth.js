import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter"; // ou "@next-auth/prisma-adapter" selon ton projet
import { prisma } from "@/lib/prisma";

const authSecret =
  process.env.NEXTAUTH_SECRET ||
  process.env.AUTH_SECRET ||
  "change-this-temporary-secret-in-cloudflare-settings";

export const authOptions = {
  secret: authSecret,
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  session: {
    strategy: "jwt", // ou "database" selon ton besoin actuel
  },
  callbacks: {
    async session({ session, token, user }) {
      if (session?.user) {
        session.user.id = token?.sub || user?.id;
      }
      return session;
    },
  },
};

export default NextAuth(authOptions);

