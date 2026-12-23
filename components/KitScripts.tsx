'use client';

import { useEffect } from 'react';
import { asset } from '../lib/site';

// The taste kit's scripts (nav sheet, hover layer, fragments, diagrams, the moment) change the DOM.
// They load after React has hydrated the page, so React never meets nodes it did not render.
const MODULES = ['assets/system.js', 'assets/motion/motion.js', 'assets/layout/layout.js', 'assets/diagrams/mount.js'];

export default function KitScripts() {
  useEffect(() => {
    for (const path of MODULES) {
      const src = asset(path);
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement('script');
      script.type = 'module';
      script.src = src;
      document.body.appendChild(script);
    }
  }, []);
  return null;
}
