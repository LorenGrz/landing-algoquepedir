import type { CSSProperties } from 'react';

// GitHub Pages serves the site under /landing-algoquepedir; a local build serves it at the root.
// Static export does not prefix plain <link>, <script> or <img> URLs, so every asset goes through asset().
export const basePath = process.env.GITHUB_ACTIONS ? '/landing-algoquepedir' : '';

export function asset(path: string): string {
  return `${basePath}/${path.replace(/^\//, '')}`;
}

export const SITE_URL = 'https://lorengrz.github.io/landing-algoquepedir/';
export const REPO_URL = 'https://github.com/LorenGrz/AlgoQuePedir';
export const EMAIL_HREF = 'mailto:lorenzograizzaro55@gmail.com';

// The page's one main action, word for word in the nav, the hero and the close.
export const MAIN_ACTION = 'Ver el código';

// Custom properties (--h, --p-h, --ax ...) the taste system reads from inline styles.
export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

// A redesigned app screen in public/screens/, cut at three widths by design/capture.sh.
export type Screen = { name: string; alt: string; phone: boolean };

export function srcSet({ name, phone }: Screen): string {
  const widths = phone ? [360, 720, 1080] : [960, 1440, 1920];
  return widths.map((w) => `${asset(`screens/${name}-${w}.webp`)} ${w}w`).join(', ');
}

export function src({ name, phone }: Screen): string {
  return asset(`screens/${name}-${phone ? 720 : 1440}.webp`);
}
