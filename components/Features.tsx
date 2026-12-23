import type { ReactNode } from 'react';
import { src, srcSet, type CSSVars, type Screen } from '../lib/site';

// features-2x2 (sections-library.md): the card's box, a flush panel on the hero's lit effect ground
// (fluted-glass, held still), one redesigned screen or the architecture diagram per panel.
const PANEL_PALETTE = JSON.stringify({ bg: '#cfd8ea', surface: '#dde4f1', ink: '#1b2233', accent: '#1f2de6' });
const PANEL_PARAMS = JSON.stringify({ drift: 0, speed: 0 });

const API_DIAGRAM = JSON.stringify({
  layout: 'hub',
  alt: 'La API REST en Spring Boot atiende a la app del cliente en React y al panel del local en Svelte.',
  center: { label: 'Spring Boot', icon: 'spring' },
  spokes: [
    { label: 'App del cliente', icon: 'react' },
    { label: 'Panel del local', icon: 'svelte' },
    { label: 'API REST', icon: 'ui:globe' },
    { label: 'Kotlin', icon: 'kotlin' },
  ],
});

function Card({ title, body, seed, children }: { title: string; body: string; seed: number; children: ReactNode }) {
  return (
    <article className="card card--row span-6 m-nolift">
      <h3>{title}</h3>
      <p>{body}</p>
      <div
        className="panel panel--flush"
        data-fx="fluted-glass"
        data-fx-seed={seed}
        data-fx-palette={PANEL_PALETTE}
        data-fx-params={PANEL_PARAMS}
      >
        {children}
      </div>
    </article>
  );
}

// A redesigned screen in the card's panel: a desktop screen from the panel's top left, running off its right
// edge; a phone screen standing at the panel's centre, cut by its foot.
function Shot({ screen }: { screen: Screen }) {
  if (screen.phone) {
    return (
      <div className="stage stage--fade-b">
        <div className="at-rise phone-in-panel shot" style={{ '--w': '260px', '--ay': '32px' } as CSSVars}>
          <img
            src={src(screen)}
            srcSet={srcSet(screen)}
            sizes="260px"
            alt={screen.alt}
            width={1080}
            height={2337}
            loading="lazy"
          />
        </div>
      </div>
    );
  }
  return (
    <div className="stage stage--fade-br">
      <div className="at-rise wide shot" style={{ '--w': '720px', '--ax': '32px', '--ay': '40px' } as CSSVars}>
        <img
          src={src(screen)}
          srcSet={srcSet(screen)}
          sizes="720px"
          alt={screen.alt}
          width={1920}
          height={1080}
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="section g2" id="funciones" aria-labelledby="funciones-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="funciones-h">
              Lo que hace Algo Que Pedir. <span className="muted">Dos apps sobre la misma API.</span>
            </h2>
          </div>
          <div className="grid">
            <Card
              title="Calcula el precio de cada plato"
              body="Suma ingredientes, valor base y comisión del local. Un plato nuevo sale con descuento su primer mes."
              seed={11}
            >
              <Shot
                screen={{
                  name: 'c2-plato',
                  alt: 'Editar plato: ingredientes con su costo de mercado y el cálculo del precio de venta',
                  phone: false,
                }}
              />
            </Card>
            <Card
              title="Muestra el estado del pedido"
              body="Pendiente, preparado o entregado, con la hora de entrega. Después quedan 7 días para calificar al local."
              seed={23}
            >
              <Shot
                screen={{
                  name: 'u4-pedido',
                  alt: 'Pedido 27 en estado preparado, sus pasos con horario y un local pendiente de calificar',
                  phone: true,
                }}
              />
            </Card>
          </div>
        </div>
        <div className="grid">
          <Card
            title="Filtra platos según tus criterios"
            body="Vegano, exquisito, impaciente o fiel, entre otros, y combinados: un plato tiene que cumplirlos todos."
            seed={37}
          >
            <Shot
              screen={{
                name: 'u5-perfil',
                alt: 'Perfil con los criterios vegano e impaciente marcados, ingredientes preferidos y la distancia',
                phone: true,
              }}
            />
          </Card>
          <Card
            title="Separa clientes y locales"
            body="La app del cliente en React y el panel del local en Svelte usan la misma API REST."
            seed={41}
          >
            <div className="dg" data-diagram={API_DIAGRAM} />
          </Card>
        </div>
      </div>
    </section>
  );
}
