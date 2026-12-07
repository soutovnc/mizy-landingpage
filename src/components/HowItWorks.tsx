const steps = [
  {
    title: "Anote o pedido",
    text: "Cliente, produto, data, horário e valor ficam salvos e prontos para consulta.",
  },
  {
    title: "Veja o que falta",
    text: "O estoque calcula os insumos necessários e destaca o que precisa ser comprado.",
  },
  {
    title: "Entregue no prazo",
    text: "O cronograma organiza o dia por horário, para nada ficar para a última hora.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section-secondary" aria-labelledby="how-title">
      <div className="container section">
        <h2 id="how-title" style={{ maxWidth: 620 }}>
          Do pedido à entrega em três passos.
        </h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li className="step" key={s.title}>
              <div className="step-number" aria-hidden="true">
                {i + 1}
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
