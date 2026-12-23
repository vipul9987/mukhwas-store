"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { CartContext, readCart, type Cart } from "@/hooks/use-cart";
import { AuthContext, useAuthListener } from "@/hooks/use-auth";
import { Icon } from "@/components/ui/icon";
import { SearchBar } from "./search-bar";
import { CartDrawer } from "@/components/cart/cart-drawer";
import type { Product } from "@/types/catalog";

const links = [["Shop", "/shop/"], ["Collections", "/#collections"], ["Combos & Gifts", "/#combos"], ["Our Story", "/about-us/"], ["Blog", "/blog/"], ["Account", "/account/"]];
type Panel = "bag" | "search" | "menu";

export function StoreShell({ brand, announcement, products, children }: { brand: string; announcement: string; products: Product[]; children: ReactNode }) {
  const auth = useAuthListener();
  const [cart, setCart] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => { setCart(readCart()); setReady(true); }, []);
  useEffect(() => {
    if (ready) {
      try { localStorage.setItem("mukhwas-cart", JSON.stringify(cart)); } catch {}
    }
  }, [cart, ready]);
  useEffect(() => {
    const target = dialog.current;
    if (!panel || !target || target.open) return;
    target.showModal();
    if (panel === "search") target.querySelector<HTMLInputElement>('input[type="search"]')?.focus();
  }, [panel]);

  function open(next: Panel) {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPanel(next);
  }

  function close() {
    dialog.current?.close();
    setPanel(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function update(id: string, quantity: number) {
    setCart(current => {
      const next = { ...current };
      if (quantity < 1) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }

  const lines = products.flatMap(product => product.variants
    .filter(variant => cart[variant.id] > 0)
    .map(variant => ({ product, variant, quantity: cart[variant.id] })));
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return <AuthContext.Provider value={auth}><CartContext.Provider value={(id, quantity = 1) => {
    setCart(current => ({ ...current, [id]: Math.min(99, (current[id] ?? 0) + quantity) }));
    open("bag");
  }}>
    <a className="skip" href="#main">Skip to content</a>
    <div className="announcement">{announcement}</div>
    <header className="site-header"><HeaderControls brand={brand} count={count} open={open} user={auth.user} /></header>
    {children}
    <dialog ref={dialog} className="drawer" aria-labelledby="panel-title" onCancel={e => { e.preventDefault(); close(); }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="drawer-content">
        <div className="drawer-head"><h2 id="panel-title">{panel === "bag" ? "Your bag" : panel === "search" ? "Search" : brand}</h2>
          <button className="icon-button" aria-label="Close panel" onClick={close}><Icon name="close" /></button>
        </div>
        {panel === "search" && <SearchBar products={products} close={close} />}
        {panel === "bag" && <CartDrawer lines={lines} update={update} close={close} />}
        {panel === "menu" && <nav className="drawer-nav" aria-label="Mobile menu">{links.map(([name, href]) => <Link key={href} href={href} onClick={close}>{name}</Link>)}</nav>}
      </div>
    </dialog>
  </CartContext.Provider></AuthContext.Provider>;
}

function HeaderControls({ brand, count, open, user }: { brand: string; count: number; open: (next: Panel) => void; user: import("@supabase/supabase-js").User | null }) {
  return <div className="wrap nav-row">
    <button className="icon-button menu-trigger" aria-label="Open menu" onClick={() => open("menu")}><Icon name="menu" /></button>
    <Link className="wordmark" href="/" aria-label={`${brand} home`}>{brand}<span>.</span></Link>
    <nav className="desktop-nav" aria-label="Main menu">{links.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}</nav>
    <div className="nav-tools">
      <Link className="icon-button" href={user ? "/account/" : "/account/login/"} aria-label={user ? "My account" : "Log in"}><Icon name="user" /></Link>
      <button className="icon-button" aria-label="Search products" onClick={() => open("search")}><Icon name="search" /></button>
      <button className="icon-button" aria-label={`Open bag, ${count} items`} onClick={() => open("bag")}><Icon name="bag" /><span className="bag-count">{count}</span></button>
    </div>
  </div>;
}
