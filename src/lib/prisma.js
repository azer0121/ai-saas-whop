import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis;
const isCloudflareWorker =
  typeof caches !== "undefined" || typeof WebSocketPair !== "undefined";

function normalizeConnectionString(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  return rawUrl.trim().replace(/^["']|["']$/g, "");
}

function createPrismaClient() {
  const connectionString = normalizeConnectionString(process.env.DATABASE_URL);
  if (!connectionString) {
    throw new Error("DATABASE_URL is missing in environment variables");
  }

  const pool = new Pool({
    connectionString,
    max: isCloudflareWorker ? 1 : 10,
  });
  const adapter = new PrismaPg(pool);

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });
}

export function getPrisma() {
  if (isCloudflareWorker) {
    return createPrismaClient();
  }

  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}

export const prisma = new Proxy(
  {},
  {
    get(_target, prop) {
      const client = getPrisma();
      const value = Reflect.get(client, prop, client);
      return typeof value === "function" ? value.bind(client) : value;
    },
  }
);

export default prisma;

