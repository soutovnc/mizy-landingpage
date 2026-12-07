import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="container header">
      <Link href="/" className="logo" aria-label={`${siteConfig.name}, página inicial`}>
        <span className="logo-mark" aria-hidden="true">
          m
        </span>
        <span className="logo-text">{siteConfig.name}</span>
      </Link>
      <nav className="nav" aria-label="Principal">
        <a href="#funcionalidades">Funcionalidades</a>
        <a href="#como-funciona">Como funciona</a>
        <a href={siteConfig.waitlistUrl} className="btn btn-dark">
          Quero o mizy
        </a>
      </nav>
    </header>
  );
}
