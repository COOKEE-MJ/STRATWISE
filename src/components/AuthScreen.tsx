import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FileCheck2,
  FolderLock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { BrandLogo } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppState } from "@/lib/app-state";

type AuthMode = "signin" | "signup";

const FEATURES = [
  {
    title: "Owner-Only Access",
    text: "No unauthorized access to private margins, revenue, and stock data.",
    Icon: ShieldCheck,
  },
  {
    title: "Isolated Workspace",
    text: "Keeps distinct consultations and simulated forecasts partitioned securely.",
    Icon: FolderLock,
  },
  {
    title: "Audit-Ready Dossiers",
    text: "Safe generation and export of your strategic advisory dossiers.",
    Icon: FileCheck2,
  },
];

export function AuthScreen() {
  const navigate = useNavigate();
  const { hydrated, isAuthenticated, isRegistered, signInDemoAccount } = useAppState();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [showForgotNotice, setShowForgotNotice] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!hydrated || !isAuthenticated) return;
    navigate({ to: isRegistered ? "/dashboard" : "/register", replace: true });
  }, [hydrated, isAuthenticated, isRegistered, navigate]);

  if (!hydrated || isAuthenticated) {
    return null;
  }

  const isSignIn = mode === "signin";

  const handleToggleMode = () => {
    setMode((prev) => (prev === "signin" ? "signup" : "signin"));
    setShowForgotNotice(false);
    setError("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password.trim() || password.trim().length < 4) {
      setError("Please enter a password (at least 4 characters for local preview).");
      return;
    }
    setError("");
    setShowForgotNotice(false);
    // Password is intentionally NOT persisted anywhere - only non-secret session metadata.
    signInDemoAccount({
      email: cleanEmail,
      ownerName: isSignIn ? "" : ownerName,
      remember,
      isFirstTimeSignup: !isSignIn,
    });
    setPassword("");
    navigate({ to: "/register" });
  };

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[45%_55%]">
      {/* Left Side: Dark Slate-Charcoal Branding Panel */}
      <aside className="flex flex-col justify-between bg-[#181512] px-8 py-10 text-[#F6F5F2] sm:px-12 lg:py-14">
        <div>
          <BrandLogo tone="dark" iconStyle="amber" size="md" />

          <h1 className="font-heading mt-12 text-3xl leading-[1.12] font-semibold tracking-tight text-[#F6F5F2] sm:text-4xl lg:mt-16">
            Protect Your Business Intelligence
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C7C1B8] sm:text-base">
            Consultations, diagnostics, and 90-day cash flow strategies are securely isolated to
            your verified owner account.
          </p>

          <ul className="mt-10 space-y-6">
            {FEATURES.map((f) => (
              <li key={f.title} className="flex items-start gap-4">
                <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#2E2924] bg-[#241F1B] text-[#D97706]">
                  <f.Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2 text-base font-semibold text-[#F6F5F2]">
                    <CheckCircle2 className="size-[18px] text-[#D97706]" aria-hidden="true" />
                    {f.title}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#C7C1B8]">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-12 border-t border-[#2E2924] pt-5 text-xs text-[#A8A29E]">
          Securing SME strategy for over 1,200+ independent businesses.
        </p>
      </aside>

      {/* Right Side: Warm Ivory Auth Form */}
      <main className="flex flex-col bg-[#F6F5F2] px-6 py-8 sm:px-12 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-[#1C1917]">
            {isSignIn ? "Sign In to Stratwise" : "Create Owner Profile"}
          </p>
          <button
            type="button"
            onClick={handleToggleMode}
            className="cursor-pointer text-xs font-semibold text-[#B45309] hover:underline"
          >
            {isSignIn ? "Need an account? Create Profile" : "Already have an account? Sign In"}
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md rounded-2xl border border-[#E5E2DC] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#1C1917]">
              {isSignIn ? "Sign In to Stratwise" : "Create Owner Profile"}
            </h2>
            <p className="mt-1.5 text-sm text-[#57534E]">
              {isSignIn
                ? "Enter your owner credentials to open your workspace."
                : "Set up your owner profile to begin Business Setup (Step 1 of 4)."}
            </p>

            {showForgotNotice ? (
              <div
                className="mt-6 space-y-3 rounded-xl border border-[#F5D0A9] bg-[#FEF3C7]/70 p-4 text-sm text-[#78350F]"
                data-testid="forgot-password-notice"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle
                    className="mt-0.5 size-4 shrink-0 text-[#B45309]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#1C1917]">
                      Password recovery requires backend auth
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      This frontend runs in local preview mode and does not store passwords or send
                      reset emails. You can return to Sign In or create/switch to a new demo owner
                      profile below.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setShowForgotNotice(false)}
                    className="bg-[#B45309] text-white hover:bg-[#92400E]"
                  >
                    Back to Sign In
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setMode("signup");
                      setShowForgotNotice(false);
                      setError("");
                    }}
                  >
                    Create Demo Profile
                  </Button>
                </div>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                {!isSignIn && (
                  <div className="space-y-1.5">
                    <Label htmlFor="auth-owner-name">Owner Name</Label>
                    <Input
                      id="auth-owner-name"
                      type="text"
                      value={ownerName}
                      maxLength={80}
                      placeholder="e.g., Arjun Mehta"
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="h-10 border-[#E5E2DC] bg-white text-sm text-[#1C1917]"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="auth-email">Email Address</Label>
                  <div className="relative flex items-center">
                    <Mail
                      className="pointer-events-none absolute left-3 size-4 text-[#78716C]"
                      aria-hidden="true"
                    />
                    <Input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      placeholder="owner@yourstore.com"
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      className="h-10 border-[#E5E2DC] bg-white pl-9 text-sm text-[#1C1917]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label htmlFor="auth-password">Password</Label>
                    {isSignIn && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowForgotNotice(true);
                          setError("");
                        }}
                        className="cursor-pointer text-xs font-medium text-[#B45309] hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative flex items-center">
                    <Input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={isSignIn ? "current-password" : "new-password"}
                      value={password}
                      placeholder="Enter your password"
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                      }}
                      className="h-10 border-[#E5E2DC] bg-white pr-10 text-sm text-[#1C1917]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-2.5 cursor-pointer rounded p-1 text-[#78716C] hover:text-[#1C1917]"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#44403C]">
                  <Checkbox
                    checked={remember}
                    onCheckedChange={(v) => setRemember(v === true)}
                    className="data-[state=checked]:border-[#B45309] data-[state=checked]:bg-[#B45309]"
                  />
                  <span>Remember this device for 30 days</span>
                </label>

                {error && (
                  <p className="text-xs font-medium text-[#B91C1C]" role="alert">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  data-testid="auth-submit"
                  className="h-10 w-full bg-[#B45309] text-sm font-semibold text-white hover:bg-[#92400E]"
                >
                  {isSignIn ? "Sign In & Continue" : "Create Profile & Continue"}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </form>
            )}

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={handleToggleMode}
                className="cursor-pointer text-xs font-medium text-[#57534E] hover:text-[#1C1917] hover:underline"
              >
                {isSignIn
                  ? "New to Stratwise? Create Owner Profile"
                  : "Already have an account? Sign In"}
              </button>
            </div>

            <p className="mt-5 border-t border-[#E5E2DC] pt-4 text-center text-xs leading-relaxed text-[#78716C]">
              Private access layer. Consultation data is restricted to your verified credentials.
              <br />
              Local preview mode - passwords are not stored in the browser.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
