# mizy, landing page

Landing page do app de gestão de confeitaria **mizy** (pedidos, estoque e cronograma de entregas).

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Páginas pré-renderizadas em build (SSG), sem JavaScript de aplicação desnecessário
- Fontes self-hosted via `next/font` (Bricolage Grotesque e DM Sans)
- CSS puro com variáveis (`src/app/globals.css`), sem dependência de UI

## Rodando

```bash
npm install
cp .env.example .env.local   # ajuste as variáveis
npm run dev                  # http://localhost:3000
npm run build && npm start   # produção
npm run lint
```

## Variáveis de ambiente

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domínio público. Alimenta canonical, sitemap, Open Graph e JSON-LD. |
| `NEXT_PUBLIC_WAITLIST_URL` | Link da lista de espera. Vazio leva para a seção `#lista`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | E-mail exibido no rodapé. Vazio oculta o item. |

## SEO incluído

- `metadata` completa no `layout.tsx` (title template, description, canonical, Open Graph, Twitter, robots)
- `robots.txt` e `sitemap.xml` gerados em `src/app/robots.ts` e `src/app/sitemap.ts`
- Imagem Open Graph (`opengraph-image.tsx`), ícone (`icon.tsx`) e `manifest.webmanifest`
- Dados estruturados JSON-LD (Organization, WebSite, SoftwareApplication) em `components/JsonLd.tsx`
- HTML semântico (`header`, `nav`, `main`, `section`, `footer`), um único `h1`, link "Ir para o conteúdo"
- Cabeçalhos de segurança em `next.config.ts`

## Trocando os mockups pelos prints do app

Os dois mockups do design estão como componentes HTML/CSS:

- `src/components/PhoneMockup.tsx` (agenda, no topo da página)
- `src/components/StockSection.tsx` (função `StockCard`, bloco de estoque)

Quando os prints estiverem prontos, coloque as imagens em `public/images/` e troque o conteúdo desses
componentes por `next/image`, com `alt` descritivo, `width`/`height` e `priority` na imagem do topo.

## Antes de publicar

- Defina `NEXT_PUBLIC_SITE_URL` com o domínio real.
- Defina `NEXT_PUBLIC_WAITLIST_URL`.
- Revise `operatingSystem` em `components/JsonLd.tsx` quando as plataformas forem confirmadas.
