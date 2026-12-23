import { assetUrl } from "@/lib/asset-url";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  /** "light" for #F6F5F2 / #FFFFFF surfaces; "dark" for #1C1917 dark chrome/sidebar surfaces. */
  tone?: "light" | "dark";
  /** "badge" puts the dark knight on a warm ivory badge; "amber" renders the #D97706 knight directly on dark chrome. */
  iconStyle?: "badge" | "amber";
  /** "sm" for compact chrome/footer, "md" for nav/sidebar header, "lg" for hero/auth. */
  size?: "sm" | "md" | "lg";
  /** Hide the wordmark text (e.g., collapsed icon sidebar). */
  showText?: boolean;
  className?: string;
};

const ICON_CONTAINER: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "size-7 rounded-md p-1",
  md: "size-8 rounded-lg p-1",
  lg: "size-11 rounded-xl p-1.5",
};

const ICON_IMAGE: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-5 w-auto",
  md: "h-7 w-auto",
  lg: "h-9 w-auto",
};

const TITLE_SIZE: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
};

export function BrandLogo({
  tone = "light",
  iconStyle = "badge",
  size = "md",
  showText = true,
  className,
}: BrandLogoProps) {
  const isDark = tone === "dark";
  const isAmberIcon = isDark && iconStyle === "amber";

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      {isAmberIcon ? (
        <img
          src={assetUrl("stratwise-logo-amber.png")}
          alt="Stratwise"
          className={cn("shrink-0 object-contain", ICON_IMAGE[size])}
        />
      ) : isDark ? (
        <span
          className={cn(
            "inline-flex shrink-0 items-center justify-center bg-background shadow-xs ring-1 ring-white/10",
            ICON_CONTAINER[size],
          )}
        >
          <img
            src={assetUrl("stratwise-logo.png")}
            alt="Stratwise"
            className="h-full w-full object-contain"
          />
        </span>
      ) : (
        <img
          src={assetUrl("stratwise-logo.png")}
          alt="Stratwise"
          className={cn("shrink-0 object-contain", ICON_IMAGE[size])}
        />
      )}

      {showText && (
        <span className="leading-none">
          <span
            className={cn(
              "block font-bold tracking-wide",
              TITLE_SIZE[size],
              isAmberIcon
                ? "text-[#FFFFFF]"
                : isDark
                  ? "text-sidebar-accent-foreground"
                  : "text-foreground",
            )}
          >
            STRATWISE
          </span>
          <span
            className={cn(
              "mt-1 block text-xs font-semibold uppercase",
              isAmberIcon
                ? "tracking-[0.06em] text-[#D97706]"
                : isDark
                  ? "tracking-[0.04em] text-copper-light"
                  : "tracking-[0.04em] text-copper",
            )}
          >
            AI Strategy Consultant
          </span>
        </span>
      )}
    </span>
  );
}
