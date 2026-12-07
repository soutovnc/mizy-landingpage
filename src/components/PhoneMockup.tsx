import { PlusIcon } from "./Icons";

/*
 * Mockup do app em HTML/CSS, igual ao design aprovado.
 * Quando os prints reais estiverem prontos, troque o conteúdo deste componente
 * por um <Image src="/images/app-agenda.png" ... /> (next/image) com alt descritivo.
 */

type Order = {
  time: string;
  type: string;
  status: string;
  tone: "success" | "primary" | "alert";
  name: string;
  client: string;
};

const orders: Order[] = [
  { time: "10:30", type: "Entrega", status: "Confirmado", tone: "success", name: "Caixa com 12 brigadeiros", client: "Helena Duarte" },
  { time: "14:00", type: "Retirada", status: "Em produção", tone: "primary", name: "Bolo de aniversário 2 kg", client: "Marina Souza" },
  { time: "16:30", type: "Entrega", status: "Falta insumo", tone: "alert", name: "Torta de limão para 10", client: "Rafael Lima" },
];

const dotClass = { success: "dot dot-success", primary: "dot", alert: "dot dot-alert" } as const;

const days = [
  { label: "sex", n: 4 },
  { label: "sáb", n: 5, active: true },
  { label: "dom", n: 6 },
  { label: "seg", n: 7 },
];

export function PhoneMockup() {
  return (
    <div className="phone" role="img" aria-label="Tela de exemplo do mizy mostrando a agenda de pedidos do dia">
      <div className="phone-screen" aria-hidden="true">
        <div className="phone-top">
          <div>
            <div className="phone-date">Sábado, 5 de dezembro</div>
            <div className="phone-title">Hoje</div>
          </div>
          <div className="phone-add">
            <PlusIcon />
          </div>
        </div>
        <ul className="phone-days">
          {days.map((d) => (
            <li key={d.n} className={`phone-day${d.active ? " is-active" : ""}`}>
              {d.label}
              <b>{d.n}</b>
            </li>
          ))}
        </ul>
        {orders.map((o) => (
          <div className="order-card" key={o.name}>
            <div className="order-meta">
              <span>
                {o.time} · {o.type}
              </span>
              <span className="status">
                <span className={dotClass[o.tone]} />
                {o.status}
              </span>
            </div>
            <div className="order-name">{o.name}</div>
            <div className="order-client">{o.client}</div>
          </div>
        ))}
        <div className="example-note">Dados de exemplo</div>
      </div>
    </div>
  );
}
