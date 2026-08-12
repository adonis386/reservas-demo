import { cookies } from "next/headers";
import { DEMO_USERS } from "./data";
import type { SessionUser } from "./types";

const COOKIE = "reservas_session";

export async function getSession(): Promise<SessionUser | null> {
  const jar = await cookies();
  const raw = jar.get(COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(raw)) as SessionUser;
  } catch {
    return null;
  }
}

export async function setSession(user: SessionUser) {
  const jar = await cookies();
  jar.set(COOKIE, encodeURIComponent(JSON.stringify(user)), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export function authenticate(
  username: string,
  password: string,
): SessionUser | null {
  const key = username.trim().toLowerCase();
  const demo = DEMO_USERS[key as keyof typeof DEMO_USERS];
  if (!demo || demo.password !== password) return null;
  return {
    username: demo.username,
    nombre: demo.nombre,
    perfil: demo.perfil,
  };
}
