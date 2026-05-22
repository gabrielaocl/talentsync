import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHmac, timingSafeEqual } from "crypto";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";

export type UserRole = "ADMIN" | "RECRUITER" | "VIEWER";

export interface UserSession {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  organizationSlug: string;
  organizationId: string;
}

const sessionCookieName = "talentsync_session";
const sessionSecret = process.env.SESSION_SECRET ?? "dev-session-secret";

function signPayload(payload: string) {
  return createHmac("sha256", sessionSecret).update(payload).digest("hex");
}

function serializeSession(session: UserSession) {
  const payload = Buffer.from(JSON.stringify(session), "utf-8").toString("base64");
  return `${payload}.${signPayload(payload)}`;
}

function parseSession(value: string | undefined): UserSession | null {
  if (!value) return null;
  try {
    const [payload, signature] = value.split(".");
    if (!payload || !signature) return null;

    const expectedSignature = signPayload(payload);
    if (!timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(expectedSignature, "hex"))) {
      return null;
    }

    const decoded = Buffer.from(payload, "base64").toString("utf-8");
    const session = JSON.parse(decoded) as UserSession;
    if (!session?.userId || !session?.role || !session?.organizationSlug) {
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { organization: true },
  });

  if (!user || !user.passwordHash || !user.organization) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;

  return {
    userId: user.id,
    name: user.name ?? user.email,
    email: user.email,
    role: user.role,
    organization: user.organization.name,
    organizationSlug: user.organization.slug,
    organizationId: user.organizationId,
  };
}

export async function getActiveSession(): Promise<UserSession | null> {
  const cookiesStore = await cookies();
  const rawSession = cookiesStore.get(sessionCookieName)?.value;
  return parseSession(rawSession);
}

export async function requireSession(): Promise<UserSession> {
  const session = await getActiveSession();
  if (!session) redirect("/sign-in");
  return session;
}

export async function requireAdmin(): Promise<UserSession> {
  const session = await requireSession();
  if (session.role !== "ADMIN") redirect("/dashboard");
  return session;
}

export async function setSessionCookie(session: UserSession) {
  const cookiesStore = await cookies();
  cookiesStore.set({
    name: sessionCookieName,
    value: serializeSession(session),
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });
}

export async function clearSessionCookie() {
  const cookiesStore = await cookies();
  cookiesStore.delete({ name: sessionCookieName, path: "/" });
}
