import { LogoMark } from './Logo';
import { Arrow } from './Nav';
import { MAIN_ACTION, REPO_URL, asset } from '../lib/site';

// The dealt hero: centred (layout-v4.md). The window is the client app's ordering flow: three phone screens
// of the redesign side by side (home, a shop's menu, checkout), one picture made by design/capture.sh, rising
// out of the lit frame that holds the page's one effect (fluted-glass). A phone crops it to the middle screen.
const ALT =
  'App del cliente de Algo Que Pedir: el inicio con locales cercanos, el menú de Pizzería Don Mateo y el checkout con pago por QR y un cupón';
const widths = (name: string, ws: number[]) => ws.map((w) => `${asset(`screens/${name}-${w}.webp`)} ${w}w`).join(', ');

export default function Hero() {
  return (
    <section className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__c">
            <span className="pill">
              <span>Proyecto grupal</span>
              <span className="muted">UNSAM</span>
            </span>
            <h1 id="hero-h">
              <LogoMark className="logo-mark logo-mark--h1" /> Pedidos de comida a locales cercanos
            </h1>
            <p className="hero__lead">
              Buscás locales dentro de tu radio, armás el pedido y pagás con 4 medios: efectivo, QR, tarjeta o
              transferencia. El local lo ve en su panel y lo marca entregado.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={REPO_URL}>
                {MAIN_ACTION}
                <Arrow />
              </a>
              <a className="btn btn--secondary" href="#local">
                Ver el panel del local
              </a>
            </div>
          </div>
          <div className="hero__window" data-fx="fluted-glass" data-fx-seed="5">
            <div className="ly-piece phones">
              <img
                src={asset('screens/h-trio-1320.webp')}
                srcSet={widths('h-trio', [880, 1320, 1760])}
                sizes="880px"
                alt={ALT}
                width={1760}
                height={1160}
                fetchPriority="high"
                data-source="client"
                data-subject="Algo Que Pedir client app screens"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
