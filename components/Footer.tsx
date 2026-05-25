"use client";

import Link from "next/link";
import CONFIG from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

export default function Footer() {
  const isMobile = useIsMobile();

  return (
    <footer style={{ background: "var(--ink)", color: "var(--white)", padding: "clamp(48px, 8vw, 100px) 0 32px" }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "0 clamp(24px, 5vw, 64px)",
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr",
        gap: isMobile ? "36px" : "clamp(32px, 5vw, 80px)",
      }}>

        {/* Marka */}
        <div>
          <div style={{ fontFamily: "var(--caveat), cursive", fontSize: isMobile ? 32 : 28, fontWeight: 600, lineHeight: 1.1, marginBottom: 14 }}>
            pazar<br />bakery
          </div>
          <p style={{ fontFamily: "var(--lora), serif", fontStyle: "italic", fontSize: 14, color: "rgba(250,250,247,0.45)", lineHeight: 1.75, maxWidth: 220, margin: "0 0 12px" }}>
            {CONFIG.footer.aciklama}
          </p>
          <p style={{ fontFamily: "var(--caveat), cursive", fontSize: 16, color: "var(--brown)", margin: 0 }}>
            {CONFIG.slogan}
          </p>
        </div>

        {/* Linkler + İletişim — mobilde yan yana */}
        {isMobile ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {/* Sayfalar */}
            <div>
              <h4 style={{ fontFamily: "var(--caveat), cursive", fontSize: 14, color: "var(--brown)", marginBottom: 16, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Sayfalar
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {CONFIG.footer.linkler.map((link, i) => (
                  <Link key={i} href={link.href} style={{
                    fontFamily: "var(--lora), serif", fontSize: 14,
                    color: "rgba(250,250,247,0.5)", textDecoration: "none",
                  }}>→ {link.isim}</Link>
                ))}
              </div>
            </div>
            {/* İletişim */}
            <div>
              <h4 style={{ fontFamily: "var(--caveat), cursive", fontSize: 14, color: "var(--brown)", marginBottom: 16, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Bize Ulaşın
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <a href={`tel:${CONFIG.telefon}`} style={{ fontFamily: "var(--lora), serif", fontSize: 13, color: "rgba(250,250,247,0.5)", textDecoration: "none" }}>{CONFIG.telefon}</a>
                <p style={{ fontFamily: "var(--lora), serif", fontSize: 13, color: "rgba(250,250,247,0.5)", lineHeight: 1.65, margin: 0 }}>{CONFIG.adres}</p>
                <p style={{ fontFamily: "var(--caveat), cursive", fontSize: 14, color: "rgba(250,250,247,0.38)", margin: 0 }}>{CONFIG.saat}</p>
                <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "var(--caveat), cursive", fontSize: 16, color: "var(--brown)", textDecoration: "none" }}>
                  {CONFIG.instagramHandle} →
                </a>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop: Linkler */}
            <div>
              <h4 style={{ fontFamily: "var(--caveat), cursive", fontSize: 16, color: "var(--brown)", marginBottom: 24, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Sayfalar
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {CONFIG.footer.linkler.map((link, i) => (
                  <Link key={i} href={link.href} style={{
                    fontFamily: "var(--lora), serif", fontSize: 14,
                    color: "rgba(250,250,247,0.5)", textDecoration: "none",
                    display: "flex", alignItems: "center", gap: 8,
                    transition: "color 0.2s",
                  }}
                    onMouseEnter={e => (e.currentTarget.style.color = "white")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(250,250,247,0.5)")}
                  >
                    <span style={{ transition: "transform 0.2s" }}
                      onMouseEnter={e => ((e.currentTarget.parentElement!.style.color = "white"), (e.currentTarget.style.transform = "translateX(3px)"))}
                      onMouseLeave={e => (e.currentTarget.style.transform = "translateX(0)")}
                    >→</span>
                    {link.isim}
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop: İletişim */}
            <div>
              <h4 style={{ fontFamily: "var(--caveat), cursive", fontSize: 16, color: "var(--brown)", marginBottom: 24, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Bize Ulaşın
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <a href={`tel:${CONFIG.telefon}`} style={{ fontFamily: "var(--lora), serif", fontSize: 14, color: "rgba(250,250,247,0.5)", textDecoration: "none" }}>{CONFIG.telefon}</a>
                <p style={{ fontFamily: "var(--lora), serif", fontSize: 14, color: "rgba(250,250,247,0.5)", lineHeight: 1.65, maxWidth: 230, margin: 0 }}>{CONFIG.adres}</p>
                <p style={{ fontFamily: "var(--caveat), cursive", fontSize: 15, color: "rgba(250,250,247,0.38)", margin: 0 }}>{CONFIG.saat}</p>
                <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "var(--caveat), cursive", fontSize: 17, color: "var(--brown)", textDecoration: "none" }}>
                  {CONFIG.instagramHandle} →
                </a>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Alt bar */}
      <div style={{
        maxWidth: 1280, margin: "48px auto 0",
        padding: isMobile ? "20px 24px 0" : "24px clamp(24px, 5vw, 64px) 0",
        borderTop: "1px solid rgba(250,250,247,0.07)",
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        justifyContent: "space-between",
        alignItems: isMobile ? "flex-start" : "center",
        gap: isMobile ? 16 : 0,
      }}>
        <p style={{ fontFamily: "var(--caveat), cursive", fontSize: 13, color: "rgba(250,250,247,0.22)", margin: 0 }}>
          © {new Date().getFullYear()} Pazar Bakery. Tüm hakları saklıdır.
        </p>
        <a href={CONFIG.ctaLink} target="_blank" rel="noopener noreferrer"
          style={{
            fontFamily: "var(--caveat), cursive", fontSize: 16,
            padding: "8px 22px", borderRadius: 999,
            background: "var(--brown)", color: "white", textDecoration: "none",
            transition: "background 0.25s",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "var(--green)")}
          onMouseLeave={e => (e.currentTarget.style.background = "var(--brown)")}
        >
          {CONFIG.ctaMetin} →
        </a>
      </div>
    </footer>
  );
}
