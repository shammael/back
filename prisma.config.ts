import "dotenv/config";
import path from "node:path";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: path.join("prisma", "schemas"),
  migrations: {
    path: path.join("prisma", "migrations"),
    seed: `bun ${path.join("prisma", "seeds", "index.seed.ts")}`,
  },
  datasource: {
    url: process.env.DATABASE_URL ? env("DATABASE_URL") : "",
  },
});
