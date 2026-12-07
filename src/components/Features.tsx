import { OrdersIcon, ScheduleIcon, StockIcon } from "./Icons";

const features = [
  {
    icon: <OrdersIcon />,
    title: "Gestão de pedidos",
    text: "Registre sabor, tamanho, decoração, valor e sinal em segundos. Acompanhe cada pedido do orçamento à entrega.",
  },
  {
    icon: <StockIcon />,
    title: "Gestão de estoque",
    text: "Saiba o que tem na despensa e o que vai faltar para os pedidos da semana, antes de a farinha acabar.",
  },
  {
    icon: <ScheduleIcon />,
    title: "Cronograma de entregas",
    text: "Uma agenda visual do dia e da semana, com horários, endereços e o que precisa estar pronto primeiro.",
  },
];

export function Features() {
  return (
    <section id="funcionalidades" className="section-secondary" aria-labelledby="features-title">
      <div className="container section">
        <div className="section-head">
          <h2 id="features-title">Tudo o que a produção precisa, em uma agenda só.</h2>
          <p className="section-lead">
            Três áreas que conversam entre si: o pedido entra, o estoque reage e a entrega fica marcada.
          </p>
        </div>
        <ul className="features">
          {features.map((f) => (
            <li className="feature" key={f.title}>
              <div className="icon-box">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
