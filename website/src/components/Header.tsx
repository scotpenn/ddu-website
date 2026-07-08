import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/content/home";
import { assessmentHref } from "@/lib/siteRoutes";

export function Header() {
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link className="brand-link" href="/" aria-label="DDU MEDIA 首页">
          <Image src="/ddu-logo.png" alt="" width={112} height={112} priority />
          <span>DDU MEDIA</span>
        </Link>

        <nav className="nav-links" aria-label="主导航">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button button-primary nav-cta" href={assessmentHref}>
          数字营销评估
        </Link>
      </div>
    </header>
  );
}
