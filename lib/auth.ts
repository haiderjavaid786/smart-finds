import { betterAuth } from "better-auth";
import bcrypt from "bcryptjs";

type AuthEnv = {
  DB: unknown;
  BETTER_AUTH_SECRET: string;
};

export function createAuth(env: AuthEnv, baseURL: string) {
  return betterAuth({
    database: env.DB as Parameters<typeof betterAuth>[0]["database"],
    secret: env.BETTER_AUTH_SECRET,
    baseURL,
    emailAndPassword: {
      enabled: true,
      password: {
        hash: (password) => bcrypt.hash(password, 10),
        verify: ({ hash, password }) => bcrypt.compare(password, hash)
      }
    },
    advanced: {
      ipAddress: {
        ipAddressHeaders: ["cf-connecting-ip"]
      },
      cookiePrefix: "smart-finds"
    },
    session: {
      expiresIn: 60 * 60 * 24 * 14,
      updateAge: 60 * 60 * 24
    }
  });
}
