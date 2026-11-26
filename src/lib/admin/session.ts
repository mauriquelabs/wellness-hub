import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiGet, getApiUrl } from "@/lib/api/client";
import type { PublishRole, UserRead } from "@/lib/api/types";

export const ADMIN_TOKEN_COOKIE = "admin_token";
const PUBLISH_ROLES = new Set<PublishRole>(["operator", "admin"]);

export function canPublish(roles: string[] | undefined | null): boolean {
  if (!roles?.length) return false;
  return roles.some((role) => PUBLISH_ROLES.has(role as PublishRole));
}

export async function getAdminToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(ADMIN_TOKEN_COOKIE)?.value ?? null;
}

export async function setAdminToken(token: string): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
}

export async function clearAdminToken(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_TOKEN_COOKIE);
}

export function authHeaders(token: string): Record<string, string> {
  return { Authorization: `Bearer ${token}` };
}

export async function getAdminUser(): Promise<UserRead | null> {
  const token = await getAdminToken();
  const baseUrl = getApiUrl();
  if (!token || !baseUrl) return null;

  const response = await apiGet(baseUrl, "/v1/me", undefined, authHeaders(token));
  if (!response || response.status !== 200) return null;
  if (!response.body || typeof response.body !== "object" || !("data" in response.body)) {
    return null;
  }
  const user = (response.body as { data: UserRead }).data;
  if (!canPublish(user.roles)) return null;
  return user;
}

export async function requireAdminUser(): Promise<UserRead> {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  return user;
}
