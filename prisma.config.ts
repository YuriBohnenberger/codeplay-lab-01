import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "src/prisma/schema.prisma",
  // MongoDB uses `db push` instead of migrations
  migrations: {
    path: "prisma/migrations", 
  },
  datasource: {
    // Loads DATABASE_URL from your .env file
    url: env("DATABASE_URL"),
  },
});