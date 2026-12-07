import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="container footer">
      <span className="footer-brand">{siteConfig.name}</span>
      <span>Gestão de pedidos, estoque e entregas para confeitarias.</span>
      {siteConfig.contactEmail ? (
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
      ) : null}
    </footer>
  );
}
