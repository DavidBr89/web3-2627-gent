import {
  dummyPasswordHash,
  hashPassword,
  verifyPassword,
} from "../../shared/lib/password.ts";
import { prisma } from "../../shared/lib/prisma.ts";
import type { LoginCredentials } from "./auth.types.ts";

export const login = async (credentials: LoginCredentials) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        email: credentials.email,
      },
    });

    const plaintTextPassword = credentials.password;

    if (!user) {
      hashPassword(dummyPasswordHash);
      return null;
    }

    const result = await verifyPassword(user.password, plaintTextPassword);

    if (result) {
      return user;
    }
  } catch (error) {
    throw new Error("Internal server error");
  }
};
