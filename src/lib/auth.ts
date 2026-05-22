import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type UserRole = "ADMIN" | "RECRUITER" | "VIEWER";

export interface UserSession {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  organizationSlug: string;
}

const sessionCookieName = "talentsync_session";

function serializeSession(session: UserSession) {
  return Buffer.from(JSON.stringify(session), "utf-8").toString("base64");
}

function parseSession(value: string | undefined): UserSession | null {
  if (!value) return null;
  try {
    const decoded = Buffer.from(value, "base64").toString("utf-8");
    const session = JSON.parse(decoded) as UserSession;
    if (!session?.userId || !session?.role || !session?.organizationSlug) {
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function getActiveSession(): UserSession | null {
  const rawSession = cookies().get(sessionCookieName)?.value;
  return parseSession(rawSession);
}

export function requireSession(): UserSession {
  const session = getActiveSession();
  if (!session) redirect("/sign-in");
  return session;
}

export function createMockSession(role: UserRole): UserSession {
  return {
    userId: `mock-${role.toLowerCase()}-${Date.now()}`,
    name:
      role === "ADMIN"
        ? "Avery Lawson"
        : role === "RECRUITER"
        ? "Jordan Lee"
        : "Sam Rivera",
    email:
      role === "ADMIN"
        ? "avery@talentsync.com"
        : role === "RECRUITER"
        ? "jordan@talentsync.com"
        : "sam@talentsync.com",
    role,
    organization: "TalentSync Solutions",
    organizationSlug: "talentsync-solutions",
  };
}

export function setSessionCookie(session: UserSession) {
  cookies().set({
    name: sessionCookieName,
    value: serializeSession(session),
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });
}

export function clearSessionCookie() {
  cookies().delete(sessionCookieName, { path: "/" });
}
