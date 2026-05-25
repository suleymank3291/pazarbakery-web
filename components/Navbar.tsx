"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import CONFIG from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

/* Üst arkaplanı açık/beyaz olan sayfalar — navbar her zaman koyu modda */
const ACIK_SAYFALAR = ["/hakkimizda", "/iletisim", "/subeler"];

const NAV_LINKS = [
  { label: "Anasayfa",   href: "/" },
  { label: "Menümüz",    href: "/menu" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim",   href: "/iletisim" },
];

/* ─── Masaüstü Navbar ─────────────────────────────────── */
function NavbarDesktop({ scrolled }: { scrolled: boolean }) {
  const linkColor  = scrolled ? "var(--ink)"  : "white";
  const linkHover  = scrolled ? "var(--brown)" : "rgba(255,255,255,0.7)";
  const textShadow = scrolled ? "none"         : "0 1px 6px rgba(0,0,0,0.55)";

  return (
    <div style={{
      maxWidth: 1280, margin: "0 auto",
      padding: "0 32px", height: 72,
      display: "flex", alignItems: "center",
      justifyContent: "space-between",
      position: "relative",
    }}>
      {/* Sol linkler */}
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {NAV_LINKS.slice(0, 2).map(({ label, href }) => (
          <Link key={href} href={href} style={{
            fontFamily: "var(--caveat), cursive", fontSize: 22,
            color: linkColor, textDecoration: "none",
            letterSpacing: "0.01em", textShadow,
            transition: "color 0.25s, text-shadow 0.35s",
          }}
            onMouseEnter={e => (e.currentTarget.style.color = linkHover)}
            onMouseLeave={e => (e.currentTarget.style.color = linkColor)}
          >{label}</Link>
        ))}
      </div>

      {/* Logo — orta */}
      <Link href="/" style={{
        position: "absolute", left: "50%", transform: "translateX(-50%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        textDecoration: "none", userSelect: "none",
      }}>
        <Image
          src="/medya/logo/logo.webp" alt="Pazar Bakery"
          width={100} height={70} style={{
            objectFit: "contain",
            filter: scrolled ? "none" : "invert(1) drop-shadow(0 1px 6px rgba(0,0,0,0.5))",
            transition: "filter 0.35s ease",
          }} priority
        />
      </Link>

      {/* Sağ linkler + CTA */}
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {NAV_LINKS.slice(2).map(({ label, href }) => (
          <Link key={href} href={href} style={{
            fontFamily: "var(--caveat), cursive", fontSize: 22,
            color: linkColor, textDecoration: "none",
            letterSpacing: "0.01em", textShadow,
            transition: "color 0.25s, text-shadow 0.35s",
          }}
            onMouseEnter={e => (e.currentTarget.style.color = linkHover)}
            onMouseLeave={e => (e.currentTarget.style.color = linkColor)}
          >{label}</Link>
        ))}
        <a href={CONFIG.ctaLink} target="_blank" rel="noopener noreferrer" style={{
          fontFamily: "var(--caveat), cursive", fontSize: 20,
          padding: "8px 24px", borderRadius: 999,
          background: scrolled ? "var(--brown)" : "rgba(255,255,255,0.15)",
          border: scrolled ? "none" : "1px solid rgba(255,255,255,0.6)",
          color: "white", textDecoration: "none",
          letterSpacing: "0.02em",
          textShadow: scrolled ? "none" : "0 1px 4px rgba(0,0,0,0.3)",
          backdropFilter: scrolled ? "none" : "blur(6px)",
          transition: "background 0.35s, border 0.35s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = scrolled ? "var(--green)" : "rgba(255,255,255,0.28)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = scrolled ? "var(--brown)" : "rgba(255,255,255,0.15)"; }}
        >{CONFIG.ctaMetin}</a>
      </div>
    </div>
  );
}

/* ─── Mobil Navbar ────────────────────────────────────── */
function NavbarMobile({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Menü açıkken scroll kilitle
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const logoFilter = (!scrolled && !open) ? "invert(1) drop-shadow(0 1px 6px rgba(0,0,0,0.5))" : "none";
  const burgerColor = (!scrolled && !open) ? "white" : "var(--ink)";

  /* Overlay — portal ile doğrudan body'ye render edilir,
     böylece nav'ın backdropFilter'ından etkilenmez */
  const overlay = (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(250,248,244,0.88)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      display: "flex", flexDirection: "column",
      transform: open ? "translateX(0)" : "translateX(100%)",
      transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
      pointerEvents: open ? "auto" : "none",
    }}>
      {/* Üst bar */}
      <div style={{
        height: 60, display: "flex", alignItems: "center",
        justifyContent: "space-between", padding: "0 20px",
        borderBottom: "1px solid rgba(26,22,18,0.07)",
        flexShrink: 0,
      }}>
        <Link href="/" onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <Image src="/medya/logo/logo.webp" alt="Pazar Bakery" width={72} height={50} style={{ objectFit: "contain" }} />
        </Link>
        <button onClick={() => setOpen(false)} style={{
          background: "none", border: "none", cursor: "pointer", padding: 8,
          display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end",
        }}>
          <span style={{ display: "block", height: 2, width: 24, borderRadius: 2, background: "var(--ink)", transform: "translateY(7px) rotate(45deg)" }} />
          <span style={{ display: "block", height: 2, width: 24, borderRadius: 2, background: "var(--ink)", opacity: 0 }} />
          <span style={{ display: "block", height: 2, width: 24, borderRadius: 2, background: "var(--ink)", transform: "translateY(-7px) rotate(-45deg)" }} />
        </button>
      </div>

      {/* Linkler */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 32px", gap: 8 }}>
        {NAV_LINKS.map(({ label, href }, i) => (
          <Link key={href} href={href} onClick={() => setOpen(false)} style={{
            fontFamily: "var(--lora), serif",
            fontSize: "clamp(32px, 9vw, 48px)",
            fontWeight: 400, fontStyle: "italic",
            color: "var(--ink)", textDecoration: "none",
            lineHeight: 1.3,
            opacity: open ? 1 : 0,
            transform: open ? "translateY(0)" : "translateY(12px)",
            transition: `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s`,
          }}>{label}</Link>
        ))}

        <div style={{
          marginTop: 32,
          opacity: open ? 1 : 0,
          transform: open ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.4s ease 0.3s, transform 0.4s ease 0.3s",
        }}>
          <a href={CONFIG.ctaLink} target="_blank" rel="noopener noreferrer" style={{
            display: "inline-block",
            fontFamily: "var(--caveat), cursive", fontSize: 20,
            padding: "12px 32px", borderRadius: 999,
            background: "var(--brown)", color: "white",
            textDecoration: "none", letterSpacing: "0.02em",
          }}>{CONFIG.ctaMetin}</a>
        </div>
      </nav>

      {/* Alt bilgi */}
      <div style={{
        padding: "24px 32px", flexShrink: 0,
        borderTop: "1px solid rgba(26,22,18,0.07)",
        opacity: open ? 1 : 0,
        transition: "opacity 0.4s ease 0.35s",
      }}>
        <p style={{ fontFamily: "var(--caveat), cursive", fontSize: 14, color: "rgba(26,22,18,0.4)", margin: 0 }}>
          {CONFIG.saat}
        </p>
        <p style={{ fontFamily: "var(--lora), serif", fontSize: 13, color: "rgba(26,22,18,0.5)", margin: "4px 0 0", fontStyle: "italic" }}>
          {CONFIG.adres}
        </p>
      </div>
    </div>
  );

  return (
    <>
      <div style={{
        height: 60, display: "flex", alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        position: "relative",
      }}>
        {/* Logo */}
        <Link href="/" onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <Image
            src="/medya/logo/logo.webp" alt="Pazar Bakery"
            width={72} height={50} style={{
              objectFit: "contain",
              filter: logoFilter,
              transition: "filter 0.35s ease",
            }} priority
          />
        </Link>

        {/* Hamburger */}
        <button onClick={() => setOpen(o => !o)} style={{
          background: "none", border: "none", cursor: "pointer",
          padding: 8, display: "flex", flexDirection: "column",
          gap: 5, alignItems: "flex-end",
        }}>
          <span style={{
            display: "block", height: 2, borderRadius: 2,
            background: open ? "var(--ink)" : burgerColor,
            width: 24,
            transform: open ? "translateY(7px) rotate(45deg)" : "none",
            transition: "transform 0.28s ease, background 0.2s",
          }} />
          <span style={{
            display: "block", height: 2, borderRadius: 2,
            background: open ? "var(--ink)" : burgerColor,
            width: 18,
            opacity: open ? 0 : 1,
            transition: "opacity 0.2s",
          }} />
          <span style={{
            display: "block", height: 2, borderRadius: 2,
            background: open ? "var(--ink)" : burgerColor,
            width: 24,
            transform: open ? "translateY(-7px) rotate(-45deg)" : "none",
            transition: "transform 0.28s ease, background 0.2s",
          }} />
        </button>
      </div>

      {/* Portal: overlay body'ye mount edilir, nav'ın backdropFilter'ından bağımsız */}
      {mounted && createPortal(overlay, document.body)}
    </>
  );
}

/* ─── Ana export ──────────────────────────────────────── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const forceScrolled = ACIK_SAYFALAR.includes(pathname);

  useEffect(() => {
    setScrolled(window.scrollY > 2);
    const fn = () => setScrolled(window.scrollY > 2);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const aktifScrolled = forceScrolled || scrolled;

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "background 0.35s ease, backdrop-filter 0.35s ease, box-shadow 0.35s ease",
      background: aktifScrolled ? "var(--white)" : "transparent",
      backdropFilter: aktifScrolled ? "blur(12px)" : "none",
      boxShadow: aktifScrolled ? "0 1px 0 rgba(26,22,18,0.07)" : "none",
    }}>
      {isMobile
        ? <NavbarMobile scrolled={aktifScrolled} />
        : <NavbarDesktop scrolled={aktifScrolled} />
      }
    </nav>
  );
}
