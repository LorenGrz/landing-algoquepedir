import { EMAIL_HREF, type CSSVars } from '../lib/site';

export const EMAIL_LABEL = 'Escribirle a Lorenzo';

// faq (sections-library.md): the page's split, every answer open.
const QUESTIONS = [
  {
    q: '¿Se puede probar Algo Que Pedir online?',
    a: 'No hay una versión publicada con su backend. El código está en GitHub: el backend corre con Gradle y cada front con Vite.',
  },
  {
    q: '¿Por qué un pedido con QR o tarjeta sale más caro?',
    a: 'El pedido suma un 5% cuando el medio de pago no es efectivo, y cada local elige qué medios acepta.',
  },
  {
    q: '¿Qué locales son certificados?',
    a: 'Los que tienen puntuación de 4 o más. Solo califica quien le pidió en los últimos 7 días.',
  },
  {
    q: '¿Cómo funcionan los cupones en los pedidos?',
    a: 'Hay cupones por día de la semana, por local y con un porcentaje extra con tope. Cada uno vence y se usa una vez.',
  },
];

export default function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h" style={{ '--hm': 2 } as CSSVars}>
      <div className="wrap">
        <div className="grid grid--top fill">
          <div className="span-5 stack-4">
            <h2 id="faq-h">Preguntas sobre Algo Que Pedir</h2>
            <p className="t-lead">Lo que no esté acá se lo podés preguntar a Lorenzo por email.</p>
            <p>
              <a className="link" href={EMAIL_HREF}>
                {EMAIL_LABEL}
              </a>
            </p>
          </div>
          <div className="faq span-6 start-7">
            {QUESTIONS.map((item) => (
              <div className="faq__item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
