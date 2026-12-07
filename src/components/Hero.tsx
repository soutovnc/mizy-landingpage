import { siteConfig } from "@/lib/site";
import { PhoneMockup } from "./PhoneMockup";

export function Hero() {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">A agenda premium da sua confeitaria.</h1>
        <p className="hero-lead">
          Pedidos, estoque e entregas no mesmo lugar, direto no celular. Menos anotação solta e
          planilha perdida, mais tempo para confeitar.
        </p>
        <div className="hero-actions">
          <a href={siteConfig.waitlistUrl} className="btn btn-primary">
            Entrar na lista de espera
          </a>
          <a href="#funcionalidades" className="btn btn-secondary">
            Ver funcionalidades
          </a>
        </div>
        <p className="hero-note">Feito para o celular, para você consultar a produção da bancada.</p>
      </div>
      <div className="hero-visual">
        <PhoneMockup />
      </div>
    </section>
  );
}
