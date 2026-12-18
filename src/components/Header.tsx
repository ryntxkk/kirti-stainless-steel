"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import type { Category } from "@/lib/types";
import { categoryPath, whatsappLink } from "@/lib/catalog";
import { Icon } from "./Icons";
export function Header({
  categories,
  whatsapp,
}: {
  categories: Pick<Category, "_id" | "parentId" | "title" | "slug" | "order">[];
  whatsapp?: string;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const desktop = useRef<HTMLDetailsElement>(null);
  function closeMenu() {
    for (const panel of [menu.current, desktop.current]) {
      if (panel?.open) panel.open = false;
    }
  }
  const pathname = usePathname();
  useEffect(() => {
    function dismissOutside(event: Event) {
      if (!(event.target instanceof Node)) return;
      for (const panel of [menu.current, desktop.current]) {
        if (panel?.open && !panel.contains(event.target)) panel.open = false;
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const panel = [menu.current, desktop.current].find((item) => item?.open);
      if (!panel) return;
      closeMenu();
      panel.querySelector("summary")?.focus({ preventScroll: true });
    }
    const mobile = window.matchMedia("(max-width: 850px)");
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", escape);
    mobile.addEventListener("change", closeMenu);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", escape);
      mobile.removeEventListener("change", closeMenu);
    };
  }, []);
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
          <span>Phulwari Sharif, Patna · Bihar</span>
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
            <Image src="/images/kss-mark.png" alt="" width={33} height={35} unoptimized />
            <span>
              KIRTI <small>STAINLESS STEEL</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
            <details className="mega" ref={desktop}>
              <summary aria-current={pathname.startsWith("/products") ? "true" : undefined}>
                Products <span aria-hidden="true">⌄</span>
              </summary>
              <div className="mega-menu">
                <Link href="/products" className="mega-heading" onClick={closeMenu}>
                  Explore all products <Icon name="arrow" />
                </Link>
                {roots.map((c, i) => (
                  <section key={c._id} className="nav-group">
                    <Link className="nav-group-title" href={categoryPath(c, categories)} onClick={closeMenu}>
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
              href={whatsappLink(whatsapp) || "/contact"}
            >
              Get a quote <Icon name="arrow" size={16} />
            </a>
            <details className="mobile-disclosure" ref={menu}>
              <summary className="icon-button menu-button" aria-label="Toggle navigation" aria-controls="mobile-menu">
                <Icon name="menu" /><Icon name="close" />
              </summary>
              <nav
                id="mobile-menu"
                className="mobile-menu container"
                aria-label="Mobile navigation"
              >
                <Link href="/" onClick={closeMenu} aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
                <details>
                  <summary aria-current={pathname.startsWith("/products") ? "true" : undefined}>
                    Products <span className="tree-toggle" aria-hidden="true">+</span>
                  </summary>
                  <Link href="/products" onClick={closeMenu}>
                    All products
                  </Link>
                  {tree(null)}
                </details>
                {nav.slice(1).map(([h, t]) => (
                  <Link key={h} href={h} onClick={closeMenu} aria-current={pathname === h ? "page" : undefined}>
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
