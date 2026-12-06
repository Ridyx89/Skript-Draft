"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

// Onglets avec la « pastille » qui glisse (même comportement que le ruban de l'app)
export default function TabBar({ items, label }) {
  const pathname = usePathname();
  const host = useRef(null);
  const [pill, setPill] = useState({ x: 0, w: 0, anim: false });
  const active = items.find((i) => (i.exact ? pathname === i.href : pathname === i.href || pathname.startsWith(i.href + "/")));

  useLayoutEffect(() => {
    const measure = (anim) => {
      const el = host.current?.querySelector(".rb-tab.on");
      setPill(el ? { x: el.offsetLeft, w: el.offsetWidth, anim } : { x: 0, w: 0, anim });
    };
    measure(false);
    const id = requestAnimationFrame(() => setPill((p) => ({ ...p, anim: true })));
    const onResize = () => measure(false);
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", onResize); };
  }, [active?.href]);

  return (
    <nav className="rb-tabs" ref={host} aria-label={label}>
      <span className="rb-pill" style={{ width: pill.w, opacity: pill.w ? 1 : 0, transform: `translateX(${pill.x - 3}px)`, transition: pill.anim ? undefined : "none" }} />
      {items.map((i) => (
        <Link key={i.href} href={i.href} className={`rb-tab${i === active ? " on" : ""}`} aria-current={i === active ? "page" : undefined}>
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
