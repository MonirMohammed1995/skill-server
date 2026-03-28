import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined in environment variables");
}

// 🔥 global type
const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
};

// 🔌 adapter
const adapter = new PrismaPg({ connectionString });

// ✅ singleton instance
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
    log: ["query", "error", "warn"], // helpful for debugging
  });

// 🧠 prevent multiple instances in dev
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}