import { createFileRoute } from "@tanstack/react-router";

import { AuthScreen } from "@/components/AuthScreen";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In - Stratwise" },
      {
        name: "description",
        content: "Sign in or create your owner profile to access Stratwise Business Setup.",
      },
      { property: "og:title", content: "Sign In - Stratwise" },
      {
        property: "og:description",
        content: "Sign in or create your owner profile to access Stratwise Business Setup.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthScreen,
});
