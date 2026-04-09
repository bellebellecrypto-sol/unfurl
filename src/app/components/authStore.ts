const AUTH_KEY = "unfurl-auth";

export interface AuthUser {
  email: string;
  name: string;
}

export function getStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.email) return parsed as AuthUser;
    return null;
  } catch {
    return null;
  }
}

export function storeUser(user: AuthUser): void {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

export function clearUser(): void {
  localStorage.removeItem(AUTH_KEY);
}

/** Derive display name from email */
export function nameFromEmail(email: string): string {
  if (email === "belle.green@gmail.com") return "Belle";
  if (email === "test@example.com") return "Test User";
  const local = email.split("@")[0] || "Friend";
  return local.charAt(0).toUpperCase() + local.slice(1);
}
