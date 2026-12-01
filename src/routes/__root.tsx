import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";

const buttonClass =
  "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page introuvable
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Cette page n’existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link to="/" className={buttonClass}>
            Retour à l’accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          La page n’a pas pu s’afficher
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Un problème est survenu. Vos données restent enregistrées sur cet
          ordinateur. Réessayez ou revenez à l’accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className={buttonClass}
          >
            Réessayer
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Cross du collège" },
      {
        name: "description",
        content:
          "Organisation du cross du collège et préparation des dossards.",
      },
      { property: "og:title", content: "Cross du collège" },
      {
        property: "og:description",
        content:
          "Organisation du cross du collège et préparation des dossards.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "data:image/png;base64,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" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  // Offline shell: cache the app's pages and assets so the app opens without
  // a network. Skipped in local development to keep hot reload intact.
  useEffect(() => {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
    if (["localhost", "127.0.0.1"].includes(window.location.hostname)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);

  // Ask the browser never to evict the app's data on its own (low disk space…).
  useEffect(() => {
    void navigator.storage?.persist?.().catch(() => false);
  }, []);

  return (
    <>
      <Outlet />
      <Toaster />
    </>
  );
}
