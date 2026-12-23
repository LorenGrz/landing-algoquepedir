import { src, srcSet, type CSSVars, type Screen } from '../lib/site';

// app-frame's place (sections-library.md): the product big, here the shop panel of the redesign (its orders
// board by state), rising out of a lit frame across the .wrap.
const BOARD: Screen = {
  name: 'c1-pedidos',
  alt: 'Panel de pedidos del local: los pedidos de Pizzería Don Mateo en columnas pendiente, preparado y entregado',
  phone: false,
};

export default function LocalPanel() {
  return (
    <section className="section" id="local" aria-labelledby="local-h">
      <div className="wrap">
        <div className="grid">
          <h2 id="local-h" className="span-5">
            El panel de pedidos del local
          </h2>
          <p className="span-6 start-7 t-lead">
            Cada pedido entra pendiente. El local lo pasa a preparado y después a entregado, o lo cancela: un pedido
            cancelado ya no vuelve.
          </p>
        </div>
        <div className="frame frame--lit fill shot-frame">
          <div className="stage stage--fade-b">
            <div className="at-rise shot" style={{ '--w': '1040px', '--ay': '48px' } as CSSVars}>
              <img
                src={src(BOARD)}
                srcSet={srcSet(BOARD)}
                sizes="(max-width: 639px) 1180px, 1040px"
                alt={BOARD.alt}
                width={1920}
                height={1080}
                loading="lazy"
                data-source="client"
                data-subject="Algo Que Pedir shop panel"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
