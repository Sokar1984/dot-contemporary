import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteShell } from "@/components/layout/site-shell";
import { Toaster } from "@/components/ui/sonner";
import { useUi } from "@/lib/store";
import { assetUrl } from "@/lib/utils";
import appCss from "../styles.css?url";

const APP_NAME = "DOT. Contemporary";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "theme-color", content: "#f4f0e8" },
      {
        name: "description",
        content:
          "DOT. Contemporary — galéria súčasného umenia v Bratislave. Predaj originálov, prenájom do firiem, výstavy v Jurkovičovej teplárni.",
      },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: assetUrl("/favicon.svg") },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: assetUrl("/__grok/manifest.webmanifest") },
      { rel: "apple-touch-icon", href: assetUrl("/__grok/icon-180.png") },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Outfit:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  const lang = useUi((s) => s.lang);
  return (
    <html lang={lang} className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <SiteShell>
            <Outlet />
          </SiteShell>
          <Toaster />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
