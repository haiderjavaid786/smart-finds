import { betterAuth } from "better-auth";
import bcrypt from "bcryptjs";

type AuthEnv = {
  DB: unknown;
  BETTER_AUTH_SECRET: string;
};

export function createAuth(env: AuthEnv, baseURL: string) {
  return betterAuth({
    // Cloudflare D1 is supported by Better Auth's built-in Kysely adapter.
    database: env.DB as Parameters<typeof betterAuth>[0]["database"],
    secret: env.BETTER_AUTH_SECRET,
    baseURL,
    trustedOrigins: [baseURL],
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 12,
      maxPasswordLength: 128,
      password: {
        hash: (password) => bcrypt.hash(password, 10),
        verify: ({ hash, password }) => bcrypt.compare(password, hash),
      },
    },
    advanced: {
      ipAddress: {
        ipAddressHeaders: ["cf-connecting-ip"],
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 14,
      updateAge: 60 * 60 * 24,
    },
  });
}
