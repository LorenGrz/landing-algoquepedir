import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import KitScripts from '../components/KitScripts';
import { SITE_URL, asset } from '../lib/site';

/*
  tasteskill 2.5.1 run (design-taste-frontend). Kind: software (an app). The deal, built exactly:
  hero centred, nav-centre, close close-word, footer footer-dark, rhythm space, buttons solid, mark: the
  client's own logo (dealt arc, not used), lit ground sky, effect fluted-glass in the hero window (and on the
  feature panels, held still), moment liquid-type in the #estados statement. Palette cool-grey-cobalt
  (start.mjs deal for a food delivery app, the first one): a cool off-white ground that leaves the food
  photographs in the app screens to carry the colour, and a cobalt accent that reads as the app's action
  colour and stays clear of the delivery rivals' reds. Type: schibsted (Schibsted Grotesk + JetBrains
  Mono). The :root block below is start.mjs's output, unchanged.
*/

const CSS = [
  'assets/system.css',
  'assets/ui/cards.css',
  'assets/motion/motion.css',
  'assets/backgrounds/backgrounds.css',
  'assets/layout/layout.css',
  'assets/icons/icon.css',
  'assets/diagrams/diagram.css',
];

const ROOT = `:root {
  --p-bg: #eef0f3; --p-surface: #e2e5ea; --p-ink: #0b0c0e; --p-muted: #5d6470;
  --p-accent: #1f2de6; --p-accent-ink: #ffffff; --p-action: #1f2de6; --p-action-ink: #ffffff;
  --p-inv-bg: #0b0c0e; --p-inv-surface: #17181a; --p-inv-ink: #eef0f3; --p-inv-muted: #8e8f92;
  --p-inv-accent: #eef0f3; --p-inv-accent-ink: #0b0c0e; --p-inv-action: #eef0f3; --p-inv-action-ink: #0b0c0e;
  --font-display: "Schibsted Grotesk", system-ui, sans-serif;
  --font-text: "Schibsted Grotesk", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.042em;
  --ly-scale: 0.98;
}`;

// The hero's entrance and the moments' guard, set before the first paint (motion.md, moments.md).
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const MOMENTS =
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

const TITLE = 'Algo Que Pedir: pedidos de comida a locales cercanos';
const DESCRIPTION =
  'App de pedidos de comida con dos fronts: la app del cliente en React y el panel del local en Svelte, sobre una API REST en Kotlin con Spring Boot. Proyecto grupal de la UNSAM.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: TITLE,
    description: 'Locales cercanos, 4 medios de pago y un panel para que el local siga cada pedido.',
    type: 'website',
    url: SITE_URL,
    images: ['share.jpg'],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: { url: asset('favicon.svg'), type: 'image/svg+xml' } },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#eef0f3',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-type="software" data-radius="round" data-ground="sky" data-buttons="solid" data-motion="">
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap"
        />
        {CSS.map((href) => (
          <link key={href} rel="stylesheet" href={asset(href)} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: ROOT }} />
        <link rel="stylesheet" href={asset('site.css')} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src={asset('assets/backgrounds/backgrounds.js')} />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
        <link rel="modulepreload" href={asset('assets/moments/moments.js')} />
        <link rel="modulepreload" href={asset('assets/moments/lib.js')} />
        <link rel="modulepreload" href={asset('assets/moments/liquid-type/moment.js')} />
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
