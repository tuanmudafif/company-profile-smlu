import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { loginSchema } from "@/lib/validators";
import { authConfig } from "@/lib/auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "Admin Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;
        if (!isDatabaseConfigured) return null;

        try {
          const email = parsed.data.email.toLowerCase();
          const user = await prisma.user.findUnique({ where: { email } });
          if (!user) return null;

          const passwordMatch = await bcrypt.compare(
            parsed.data.password,
            user.passwordHash
          );
          if (!passwordMatch) return null;

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          };
        } catch (err) {
          console.error("Auth error:", err);
          return null;
        }
      },
    }),
  ],
});

export async function requireAdminSession() {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return null;
  }
  return session;
}

export async function logAdminActivity(params: {
  userId?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  summary: string;
}) {
  if (!isDatabaseConfigured) return;
  try {
    await prisma.adminActivity.create({
      data: {
        userId: params.userId ?? null,
        action: params.action,
        entity: params.entity,
        entityId: params.entityId ?? null,
        summary: params.summary,
      },
    });
  } catch (err) {
    console.error("Failed to log admin activity:", err);
  }
}
