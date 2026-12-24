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
import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";

type AuthMode = "signin" | "signup";

const FEATURES = [
  {
    titleKey: "auth.feature1Title",
    textKey: "auth.feature1Text",
    Icon: ShieldCheck,
  },
  {
    titleKey: "auth.feature2Title",
    textKey: "auth.feature2Text",
    Icon: FolderLock,
  },
  {
    titleKey: "auth.feature3Title",
    textKey: "auth.feature3Text",
    Icon: FileCheck2,
  },
] as const;

export function AuthScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { hydrated, isAuthenticated, isRegistered, signInDemoAccount } = useAppState();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [showForgotNotice, setShowForgotNotice] = useState(false);
  const [oauthNotice, setOauthNotice] = useState<string | null>(null);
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
    setOauthNotice(null);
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
    setOauthNotice(null);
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
            {t("auth.brandHeading")}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C7C1B8] sm:text-base">
            {t("auth.brandSubtitle")}
          </p>

          <ul className="mt-10 space-y-6">
            {FEATURES.map((f) => (
              <li key={f.titleKey} className="flex items-start gap-4">
                <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#2E2924] bg-[#241F1B] text-[#D97706]">
                  <f.Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2 text-base font-semibold text-[#F6F5F2]">
                    <CheckCircle2 className="size-[18px] text-[#D97706]" aria-hidden="true" />
                    {t(f.titleKey)}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#C7C1B8]">{t(f.textKey)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-12 border-t border-[#2E2924] pt-5 text-xs text-[#A8A29E]">
          {t("auth.brandFooter")}
        </p>
      </aside>

      {/* Right Side: Warm Ivory Auth Form */}
      <main className="flex flex-col bg-[#F6F5F2] px-6 py-8 sm:px-12 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-[#1C1917]">
            {isSignIn ? t("auth.signInTitle") : t("auth.createProfileTitle")}
          </p>
          <button
            type="button"
            onClick={handleToggleMode}
            className="cursor-pointer text-xs font-semibold text-[#B45309] hover:underline"
          >
            {isSignIn ? t("auth.needAccount") : t("auth.haveAccount")}
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md rounded-2xl border border-[#E5E2DC] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#1C1917]">
              {isSignIn ? t("auth.signInTitle") : t("auth.createProfileTitle")}
            </h2>
            {!isSignIn && (
              <p className="mt-1.5 text-sm text-[#57534E]">{t("auth.createProfileSubtitle")}</p>
            )}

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
                    <p className="font-semibold text-[#1C1917]">{t("auth.forgotTitle")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      {t("auth.forgotBody")}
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
                    {t("auth.backToSignIn")}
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
                    {t("auth.createDemoProfile")}
                  </Button>
                </div>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                {!isSignIn && (
                  <div className="space-y-1.5">
                    <Label htmlFor="auth-owner-name">{t("auth.ownerName")}</Label>
                    <Input
                      id="auth-owner-name"
                      type="text"
                      value={ownerName}
                      maxLength={80}
                      placeholder={t("auth.ownerNamePlaceholder")}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="h-10 border-[#E5E2DC] bg-white text-sm text-[#1C1917]"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="auth-email">{t("auth.emailLabel")}</Label>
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
                      placeholder={t("auth.emailPlaceholder")}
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
                    <Label htmlFor="auth-password">{t("auth.passwordLabel")}</Label>
                    {isSignIn && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowForgotNotice(true);
                          setError("");
                        }}
                        className="cursor-pointer text-xs font-medium text-[#B45309] hover:underline"
                      >
                        {t("auth.forgotPassword")}
                      </button>
                    )}
                  </div>
                  <div className="relative flex items-center">
                    <Input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={isSignIn ? "current-password" : "new-password"}
                      value={password}
                      placeholder={t("auth.passwordPlaceholder")}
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
                  <span>{t("auth.rememberDevice")}</span>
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
                  {isSignIn ? t("auth.signInContinue") : t("auth.createContinue")}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>

                <div className="relative py-1">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <span className="w-full border-t border-stone-200" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-white px-3 text-stone-500">{t("auth.or")}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setOauthNotice(t("auth.googleNotice"))}
                    className="flex h-10 w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-stone-200 bg-white px-4 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F6F5F2]"
                  >
                    <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    {t("auth.continueGoogle")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOauthNotice(t("auth.linkedInNotice"))}
                    className="flex h-10 w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-stone-200 bg-white px-4 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F6F5F2]"
                  >
                    <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#0A66C2"
                        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"
                      />
                    </svg>
                    {t("auth.continueLinkedIn")}
                  </button>
                </div>

                {oauthNotice && (
                  <p
                    data-testid="oauth-notice"
                    className="rounded-lg border border-[#F5D0A9] bg-[#FEF3C7]/70 px-3 py-2 text-xs leading-relaxed text-[#78350F]"
                  >
                    {oauthNotice}
                  </p>
                )}
              </form>
            )}

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={handleToggleMode}
                className="cursor-pointer text-xs font-medium text-[#57534E] hover:text-[#1C1917] hover:underline"
              >
                {isSignIn ? t("auth.newToStratwise") : t("auth.haveAccount")}
              </button>
            </div>

            <p className="mt-5 border-t border-[#E5E2DC] pt-4 text-center text-xs leading-relaxed text-[#78716C]">
              {t("auth.localPreviewNote")}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
