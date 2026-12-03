import Image from "next/image";
import Link from "next/link";
import { company } from "@/app/company";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="ЕМ ГРУПП, главная страница">
      <Image src="/emlogo-small.webp" alt="" width={46} height={46} />
      <span className="brand-name">{company.name}</span>
    </Link>
  );
}

export default function Header({ active }: { active?: "automation" | "metrology" | "services" }) {
  return (
    <header className="site-header">
      <div className="shell header-layout">
        <Brand />
        <nav className="navigation" aria-label="Основная навигация">
          <Link href="/" aria-current={active === "metrology" ? "page" : undefined}>Метрология</Link>
          <Link href="/asutp" aria-current={active === "automation" ? "page" : undefined}>Автоматизация</Link>
          <Link href="/services" aria-current={active === "services" ? "page" : undefined}>Все услуги</Link>
          <a href="#contacts">Контакты</a>
        </nav>
        <a className="header-phone" href={company.phoneHref}>{company.phone}</a>
      </div>
    </header>
  );
}
