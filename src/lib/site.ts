export const siteConfig = {
  name: "mizy",
  title: "mizy | Agenda premium para confeitarias",
  description:
    "Gestão de pedidos, controle de estoque e cronograma de entregas para confeitarias, direto no celular. Entre na lista de espera do mizy.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_BR",
  waitlistUrl: process.env.NEXT_PUBLIC_WAITLIST_URL || "#lista",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  keywords: [
    "aplicativo para confeitaria",
    "gestão de confeitaria",
    "controle de pedidos de bolos",
    "controle de estoque confeitaria",
    "agenda de entregas",
    "app para confeiteira",
  ],
} as const;

export const colors = {
  text: "#2C1810",
  textSecondary: "#60646C",
  primary: "#C8843A",
  secondary: "#F5EDD8",
  background: "#FAF7F2",
  alert: "#D94F3D",
  success: "#4A9B6F",
} as const;
