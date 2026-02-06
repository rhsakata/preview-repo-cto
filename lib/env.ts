/**
 * Environment variable validation utilities
 * This module validates and provides type-safe access to environment variables
 */

import { z } from "zod";

// Define the schema for environment variables
const envSchema = z.object({
  // Node environment
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  // Public environment variables (accessible in browser)
  NEXT_PUBLIC_APP_URL: z.string().url().optional().default("http://localhost:3000"),
  
  // Private environment variables (server-side only)
  // Add your private env vars here
  // DATABASE_URL: z.string().url(),
  // API_SECRET_KEY: z.string().min(32),
});

// Parse and validate environment variables
function validateEnv() {
  try {
    const env = envSchema.parse({
      NODE_ENV: process.env.NODE_ENV,
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
      // Add your env vars here
    });
    return env;
  } catch (error) {
    console.error("❌ Invalid environment variables:", error);
    throw new Error("Invalid environment variables");
  }
}

// Export validated environment variables
export const env = validateEnv();

// Type for environment variables
export type Env = z.infer<typeof envSchema>;
