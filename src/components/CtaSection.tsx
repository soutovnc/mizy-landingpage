import { siteConfig } from "@/lib/site";

export function CtaSection() {
  return (
    <section id="lista" className="container cta-wrap" aria-labelledby="cta-title">
      <div className="cta">
        <h2 id="cta-title">Sua confeitaria merece uma agenda à altura.</h2>
        <p>Entre na lista de espera e seja avisada quando o mizy chegar ao seu celular.</p>
        <a href={siteConfig.waitlistUrl} className="btn btn-primary">
          Entrar na lista de espera
        </a>
      </div>
    </section>
  );
}
