"use client";
import { useRef } from "react";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import type { Category, Settings } from "@/lib/types";
import { categoryPath, phoneLink, whatsappLink } from "@/lib/catalog";
import { Icon } from "./Icons";
export function Header({
  categories,
  settings,
}: {
  categories: Category[];
  settings: Settings;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  function closeMenu() { if (menu.current) menu.current.open = false; }
  const pathname = usePathname();
  const ordered = [...categories].sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  const roots = ordered.filter((c) => !c.parentId);
  const nav = [
    ["/", "Home"],
    ["/updates", "Updates"],
    ["/gallery", "Our Work"],
    ["/about", "About Us"],
    ["/contact", "Contact"],
  ];
  function tree(parent: string | null, depth = 0): React.ReactNode {
    return depth > 5
      ? null
      : ordered
          .filter((c) => c.parentId === parent || (!parent && !c.parentId))
          .map((c) => (
            <div key={c._id} className="tree-node">
              {categories.some((x) => x.parentId === c._id) ? (
                <details>
                  <summary><span>{c.title}</span><span className="tree-toggle" aria-hidden="true">+</span></summary>
                  <Link
                    onClick={closeMenu}
                    href={categoryPath(c, categories)}
                  >
                    View all {c.title}
                  </Link>
                  {tree(c._id, depth + 1)}
                </details>
              ) : (
                <Link
                  onClick={closeMenu}
                  href={categoryPath(c, categories)}
                >
                  {c.title}
                </Link>
              )}
            </div>
          ));
  }
  return (
    <>
      <div className="topline">
        <div className="container">
          <span>STAINLESS STEEL. ENDLESS POSSIBILITIES.</span>
          <span>Phulwarisharif, Patna · Bihar</span>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Link
            href="/"
            className="brand"
            aria-label="Kirti Stainless Steel home"
            onClick={closeMenu}
          >
            <span className="brand-mark" aria-hidden="true">
              K<span />
            </span>
            <span>
              KIRTI <small>STAINLESS STEEL</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
            <details className="mega">
              <summary>
                Products <span>⌄</span>
              </summary>
              <div className="mega-menu">
                <Link href="/products" className="mega-heading">
                  Explore all products <Icon name="arrow" />
                </Link>
                {roots.map((c, i) => (
                  <section key={c._id} className="nav-group">
                    <Link className="nav-group-title" href={categoryPath(c, categories)}>
                      <span className="nav-group-number">{String(i + 1).padStart(2, "0")}</span>
                      <span>{c.title}</span>
                    </Link>
                    <div className="nav-group-items">{tree(c._id, 1)}</div>
                  </section>
                ))}
              </div>
            </details>
            {nav.slice(1).map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link
              href="/search"
              className="icon-button"
              aria-label="Search products"
            >
              <Icon name="search" />
            </Link>
            <a
              className="button small desktop-quote"
              href={whatsappLink(settings.whatsapp) || "/contact"}
            >
              Get a quote <Icon name="arrow" size={16} />
            </a>
            <a
              className="icon-button mobile-call"
              href={phoneLink(settings.phone) || "/contact"}
              aria-label={
                settings.phone
                  ? "Call Kirti Stainless Steel"
                  : "Contact Kirti Stainless Steel"
              }
            >
              <Icon name="phone" />
            </a>
            <details className="mobile-disclosure" ref={menu}>
              <summary className="icon-button menu-button" aria-label="Toggle navigation" aria-controls="mobile-menu"><Icon name="menu" /></summary>
              <nav
                id="mobile-menu"
                className="mobile-menu container"
                aria-label="Mobile navigation"
                onKeyDown={(e) => {
                  if (e.key === "Escape") closeMenu();
                }}
              >
                {nav.slice(0, 1).map(([h, t]) => (
                  <Link key={h} href={h} onClick={closeMenu}>
                    {t}
                  </Link>
                ))}
                <details>
                  <summary>Products</summary>
                  <Link href="/products" onClick={closeMenu}>
                    All products
                  </Link>
                  {tree(null)}
                </details>
                {nav.slice(1).map(([h, t]) => (
                  <Link key={h} href={h} onClick={closeMenu}>
                    {t}
                  </Link>
                ))}
              </nav>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}
