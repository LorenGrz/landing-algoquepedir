// The dealt moment (liquid-type) in a statement section of its own: the order's states set large, the
// headline rippling under the pointer (plain type on touch and under reduced motion), and under it the
// transitions the backend allows (Pedido.kt): pending to prepared to delivered, cancelled from any of them.
const STATES = JSON.stringify({
  layout: 'free',
  alt: 'Un pedido pasa de pendiente a preparado y de preparado a entregado; desde cualquiera de los tres se puede cancelar, y un pedido cancelado no vuelve.',
  nodes: [
    { id: 'pen', label: 'Pendiente', icon: 'ui:receipt', at: [0.14, 0.32], atCompact: [0.5, 0.12] },
    { id: 'pre', label: 'Preparado', icon: 'ui:chef-hat', at: [0.5, 0.32], atCompact: [0.5, 0.4] },
    { id: 'ent', label: 'Entregado', icon: 'ui:package-check', done: true, at: [0.86, 0.32], atCompact: [0.5, 0.68] },
    { id: 'can', label: 'Cancelado', icon: 'ui:x', at: [0.5, 0.78], atCompact: [0.5, 0.92] },
  ],
  edges: [
    { from: 'pen', to: 'pre' },
    { from: 'pre', to: 'ent' },
    { from: 'pen', to: 'can', curve: 'elbow' },
    { from: 'ent', to: 'can', curve: 'elbow' },
  ],
});

export default function Estados() {
  return (
    <section className="section" id="estados" aria-labelledby="estados-h">
      <div className="wrap">
        <div className="statement__body" data-moment="liquid-type">
          <h2 id="estados-h" className="mo-lt__type">
            Cuatro estados para cada pedido
          </h2>
          <p className="t-lead">
            El backend valida cada cambio de estado: un pedido no salta de pendiente a entregado, y uno cancelado no se
            reactiva.
          </p>
        </div>
        <div className="frame frame--lit states-frame">
          <div className="dg" data-diagram={STATES} />
        </div>
      </div>
    </section>
  );
}
