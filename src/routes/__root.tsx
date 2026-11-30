import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://laras-kantinchen.de/#business",
  name: "Laras Kantinchen",
  description:
    "Foodtruck-Catering mit Oldtimer-Foodtrucks für Hochzeiten, Firmenevents, Geburtstage und Festivals in der Rhein-Neckar- und Rhein-Main-Region.",
  image: "https://laras-kantinchen.de/img/Kantinchen12.jpeg",
  url: "https://laras-kantinchen.de/",
  telephone: "+491726676787",
  email: "laras-kantinchen@email.de",
  priceRange: "€€",
  foundingDate: "2016",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Christoph-Kröwerath-Straße 132",
    postalCode: "67071",
    addressLocality: "Ludwigshafen am Rhein",
    addressCountry: "DE",
  },
  areaServed: [
    { "@type": "City", name: "Mannheim" },
    { "@type": "City", name: "Heidelberg" },
    { "@type": "City", name: "Ludwigshafen am Rhein" },
    { "@type": "City", name: "Frankenthal" },
    { "@type": "AdministrativeArea", name: "Rhein-Neckar-Region" },
    { "@type": "AdministrativeArea", name: "Rhein-Main-Region" },
  ],
  sameAs: [
    "https://www.instagram.com/laras_kantinchen/",
    "https://de-de.facebook.com/laraskantinchen/",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Foodtruck Catering Leistungen",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Foodtruck Catering für Hochzeiten & Privatfeiern",
          url: "https://laras-kantinchen.de/#services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Foodtruck Catering für Firmenevents",
          url: "https://laras-kantinchen.de/#services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Streetfood & Festival Catering",
          url: "https://laras-kantinchen.de/#services",
        },
      },
    ],
  },
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Foodtruck mieten Mannheim & Heidelberg | Laras Kantinchen" },
      {
        name: "description",
        content:
          "Foodtruck mieten in Mannheim, Heidelberg und der Rhein-Neckar-Region: Catering für Hochzeiten, Firmenevents und Festivals. Seit 2016 mit Oldtimer-Foodtrucks unterwegs.",
      },
      { name: "author", content: "Laras Kantinchen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Foodtruck mieten Mannheim & Heidelberg | Laras Kantinchen" },
      { name: "twitter:title", content: "Foodtruck mieten Mannheim & Heidelberg | Laras Kantinchen" },
      { property: "og:description", content: "Foodtruck mieten in Mannheim, Heidelberg und der Rhein-Neckar-Region: Catering für Hochzeiten, Firmenevents und Festivals. Seit 2016 mit Oldtimer-Foodtrucks unterwegs." },
      { name: "twitter:description", content: "Foodtruck mieten in Mannheim, Heidelberg und der Rhein-Neckar-Region: Catering für Hochzeiten, Firmenevents und Festivals. Seit 2016 mit Oldtimer-Foodtrucks unterwegs." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/5bfa0cb4138727116564d984147a36df/id-preview-b7bc9470--596f0b29-a03c-4e1d-8bf8-9a256e293f51.lovable.app-1786199331772.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/5bfa0cb4138727116564d984147a36df/id-preview-b7bc9470--596f0b29-a03c-4e1d-8bf8-9a256e293f51.lovable.app-1786199331772.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
    scripts: [
      {
        src: "https://www.googletagmanager.com/gtag/js?id=AW-16711717313",
        async: true,
      },
      {
        children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-16711717313');`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
