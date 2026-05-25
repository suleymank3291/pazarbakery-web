"use client";

import CONFIG from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

export default function IletisimSayfasi() {
  const isMobile = useIsMobile();
  return (
    <main style={{ background: "var(--white)", paddingTop: 64, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(60px,8vw,100px) clamp(24px,5vw,64px)" }}>

        {/* Başlık */}
        <div style={{ textAlign: "center", marginBottom: "clamp(40px,6vw,72px)" }}>
          <span style={{ fontFamily: "var(--caveat), cursive", fontSize: 13, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--brown)", display: "block", marginBottom: 18 }}>
            bize ulaşın
          </span>
          <h1 style={{ fontFamily: "var(--lora), serif", fontSize: "clamp(32px,5vw,68px)", color: "var(--ink)", fontWeight: 400, margin: 0, lineHeight: 1.1 }}>
            İletişim{" "}<em style={{ fontStyle: "italic", color: "var(--brown)" }}>bilgileri.</em>
          </h1>
        </div>

        {/* İki sütun */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 16 : 20, alignItems: "stretch" }}>

          {/* Sol: bilgiler */}
          <div style={{
            background: "var(--brown)", borderRadius: 28, padding: "clamp(36px,5vw,56px)",
            color: "white", display: "flex", flexDirection: "column", gap: 36,
          }}>
            <div>
              <span style={{ fontFamily: "var(--caveat), cursive", fontSize: 30, fontWeight: 600, lineHeight: 1.1, display: "block" }}>Pazar Bakery</span>
              <span style={{ fontFamily: "var(--caveat), cursive", fontSize: 16, color: "rgba(255,255,255,0.6)" }}>{CONFIG.slogan}</span>
            </div>

            {[
              { label: "Adres", content: CONFIG.adres },
              { label: "Telefon", content: CONFIG.telefon, href: `tel:${CONFIG.telefon}` },
            ].map(({ label, content, href }) => (
              <div key={label}>
                <p style={{ fontFamily: "var(--caveat), cursive", fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 6 }}>{label}</p>
                {href
                  ? <a href={href} style={{ fontFamily: "var(--lora), serif", fontSize: 16, color: "white", textDecoration: "none" }}>{content}</a>
                  : <p style={{ fontFamily: "var(--lora), serif", fontSize: 16, lineHeight: 1.65, margin: 0 }}>{content}</p>}
              </div>
            ))}

            <div>
              <p style={{ fontFamily: "var(--caveat), cursive", fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 6 }}>Çalışma Saatleri</p>
              <p style={{ fontFamily: "var(--lora), serif", fontSize: 16, lineHeight: 1.9, margin: 0 }}>
                <span style={{ color: "rgba(255,255,255,0.6)" }}>Salı</span> — Kapalı<br />
                <span style={{ color: "rgba(255,255,255,0.6)" }}>Pazar</span> — <strong>08:00–16:00</strong><br />
                <span style={{ color: "rgba(255,255,255,0.6)" }}>Diğer günler</span> — <strong>08:00–19:00</strong>
              </p>
            </div>

            <div>
              <p style={{ fontFamily: "var(--caveat), cursive", fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 6 }}>Instagram</p>
              <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: "var(--caveat), cursive", fontSize: 20, color: "white", textDecoration: "none" }}>
                {CONFIG.instagramHandle} →
              </a>
            </div>

            <a href={CONFIG.ctaLink} target="_blank" rel="noopener noreferrer"
              style={{
                fontFamily: "var(--caveat), cursive", fontSize: 18,
                padding: "12px 28px", borderRadius: 999,
                background: "white", color: "var(--brown)", textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: 6,
                alignSelf: "flex-start", marginTop: "auto",
              }}>
              {CONFIG.ctaMetin} →
            </a>
          </div>

          {/* Sağ: harita */}
          <div style={{ borderRadius: 28, overflow: "hidden", minHeight: isMobile ? 320 : 500 }}>
            <iframe
              src={CONFIG.googleMapsEmbed}
              width="100%" height="100%"
              style={{ border: 0, minHeight: isMobile ? 320 : 500, display: "block" }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pazar Bakery Konum"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
