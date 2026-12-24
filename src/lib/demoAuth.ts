export type DemoSession = {
  signedIn: true;
  email: string;
  ownerName: string;
  rememberUntil: string;
  demoAuthMode: "local-preview";
  isFirstTimeSignup: boolean;
};

export const DEMO_SESSION_STORAGE_KEY = "stratwise:demo-session:v1";

/**
 * Local preview session helper.
 * Stores ONLY non-secret session metadata - never stores passwords (plain-text or hashed).
 * Replace these functions with backend bcrypt auth API calls when the server is connected.
 */
export function isDemoSessionValid(session: DemoSession | null): session is DemoSession {
  if (!session || session.signedIn !== true || !session.email) return false;
  const expiresAt = Date.parse(session.rememberUntil);
  if (Number.isNaN(expiresAt)) return false;
  return expiresAt > Date.now();
}

export function readDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DEMO_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoSession>;
    if (
      parsed.signedIn !== true ||
      typeof parsed.email !== "string" ||
      typeof parsed.ownerName !== "string" ||
      typeof parsed.rememberUntil !== "string" ||
      parsed.demoAuthMode !== "local-preview"
    ) {
      return null;
    }
    const candidate: DemoSession = {
      signedIn: true,
      email: parsed.email,
      ownerName: parsed.ownerName,
      rememberUntil: parsed.rememberUntil,
      demoAuthMode: "local-preview",
      isFirstTimeSignup: parsed.isFirstTimeSignup === true,
    };
    if (!isDemoSessionValid(candidate)) {
      window.localStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
      return null;
    }
    return candidate;
  } catch {
    return null;
  }
}

export function createDemoSession({
  email,
  ownerName,
  remember,
  isFirstTimeSignup = false,
}: {
  email: string;
  ownerName?: string;
  remember: boolean;
  isFirstTimeSignup?: boolean;
}): DemoSession {
  const cleanEmail = email.trim().toLowerCase();
  const fallbackName = cleanEmail.split("@")[0] || "Owner";
  const cleanName = ownerName?.trim() || fallbackName;
  const ttlMs = remember ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
  const session: DemoSession = {
    signedIn: true,
    email: cleanEmail,
    ownerName: cleanName,
    rememberUntil: new Date(Date.now() + ttlMs).toISOString(),
    demoAuthMode: "local-preview",
    isFirstTimeSignup,
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(DEMO_SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage errors in private mode.
    }
  }
  return session;
}

export function clearDemoSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors on sign out.
  }
}
