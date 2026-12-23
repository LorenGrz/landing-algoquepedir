import { asset, type CSSVars } from '../lib/site';

// integrations-grid, the big grid (sections-library.md): twelve tools, each by its real icon.
const TOOLS = [
  { icon: 'kotlin', name: 'Kotlin', meta: 'Backend', w: 40, h: 40, shape: '' },
  { icon: 'spring', name: 'Spring Boot 3.3', meta: 'API REST', w: 40, h: 40, shape: '' },
  { icon: 'gradle', name: 'Gradle', meta: 'Build', w: 40, h: 29, shape: 'ic-land' },
  { icon: 'react', name: 'React 19', meta: 'App del cliente', w: 40, h: 36, shape: '' },
  { icon: 'tailwindcss', name: 'Tailwind CSS v4', meta: 'App del cliente', w: 40, h: 24, shape: 'ic-land' },
  { icon: 'svelte', name: 'Svelte 5', meta: 'Panel del local', w: 33, h: 40, shape: '' },
  { icon: 'typescript', name: 'TypeScript', meta: 'Los dos fronts', w: 40, h: 40, shape: '' },
  { icon: 'vitejs', name: 'Vite 7', meta: 'Los dos fronts', w: 40, h: 25, shape: 'ic-land' },
  { icon: 'vitest', name: 'Vitest', meta: 'Tests unitarios', w: 40, h: 37, shape: '' },
  { icon: 'testing-library', name: 'Testing Library', meta: 'Tests de React', w: 40, h: 40, shape: '' },
  { icon: 'playwright', name: 'Playwright', meta: 'Tests e2e', w: 40, h: 30, shape: 'ic-land' },
  { icon: 'github-actions', name: 'GitHub Actions', meta: 'Deploy', w: 40, h: 40, shape: '' },
] as const;

export default function Stack() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-h" style={{ '--hm': 2 } as CSSVars}>
      <div className="wrap">
        <div className="grid">
          <h2 id="stack-h" className="span-5">
            El stack de Algo Que Pedir
          </h2>
          <p className="span-6 start-7 t-lead">
            Backend en Kotlin con Spring Boot 3.3. La app del cliente en React 19 y el panel del local en Svelte 5 con
            SvelteKit, los dos en TypeScript con Vite.
          </p>
        </div>
        {/* the mosaic is the section's picture: one labelled image of the twelve real tool marks */}
        <div
          className="ic-grid ic-grid--mosaic stack-grid"
          role="img"
          aria-label={`Stack de Algo Que Pedir: ${TOOLS.map((tool) => tool.name).join(', ')}`}
        >
          {TOOLS.map((tool) => (
            <div className="ic-cell" key={tool.name}>
              <span className="ic-tile ic-tile--40">
                <img
                  className={`ic ic-40 ${tool.shape}`.trim()}
                  src={asset(`assets/icons/${tool.icon}.svg`)}
                  alt=""
                  width={tool.w}
                  height={tool.h}
                  loading="lazy"
                  data-icon={tool.icon}
                />
              </span>
              <div>
                <div className="ic-cell__name">{tool.name}</div>
                <div className="ic-cell__meta">{tool.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
