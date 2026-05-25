"use client";

import Image from "next/image";
import { useEffect, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { MENU, type MenuKategori, type Urun, type AltGrup } from "@/lib/menu-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useIsMobile } from "@/hooks/useIsMobile";

const N = MENU.length; // 7

/* ─── Yardımcı: fiyat formatı ────────────────────────── */
const fiyatFmt = (f: number) => `${f.toLocaleString("tr-TR")} ₺`;

/* ─── Rozet ──────────────────────────────────────────── */
function Rozet({ acik }: { acik: boolean }) {
  return (
    <span style={{
      display: "inline-block",
      fontFamily: "var(--caveat), cursive",
      fontSize: 11,
      letterSpacing: "0.08em",
      padding: "2px 8px",
      borderRadius: 999,
      background: acik ? "rgba(255,255,255,0.15)" : "rgba(107,76,56,0.12)",
      color: acik ? "rgba(255,255,255,0.8)" : "var(--brown)",
      border: acik ? "1px solid rgba(255,255,255,0.2)" : "1px solid rgba(107,76,56,0.2)",
      marginLeft: 8,
      verticalAlign: "middle",
    }}>
      ✦ öne çıkan
    </span>
  );
}

/* ─── KART LAYOUT — Ekmekler & Galette ──────────────── */
function KartPanel({ kat }: { kat: MenuKategori }) {
  const urunler = kat.urunler ?? [];
  return (
    <div style={{ padding: "clamp(32px, 5vw, 64px) clamp(24px, 6vw, 80px)" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(clamp(200px, 22vw, 280px), 1fr))",
        gap: "clamp(16px, 2vw, 28px)",
      }}>
        {urunler.map((u, i) => (
          <div key={i} style={{
            background: "white",
            borderRadius: "clamp(16px, 1.6vw, 22px)",
            overflow: "hidden",
            boxShadow: "0 2px 24px rgba(26,22,18,0.07)",
            border: "1px solid rgba(26,22,18,0.05)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(26,22,18,0.13)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 24px rgba(26,22,18,0.07)"; }}
          >
            {u.gorsel && (
              <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", overflow: "hidden" }}>
                <Image src={u.gorsel} alt={u.isim} fill unoptimized style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.transform = "scale(1.04)")}
                  onMouseLeave={e => ((e.target as HTMLElement).style.transform = "scale(1)")}
                />
              </div>
            )}
            <div style={{ padding: "clamp(14px, 1.5vw, 20px)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <h3 style={{
                  fontFamily: "var(--lora), serif",
                  fontSize: "clamp(15px, 1.4vw, 18px)",
                  fontWeight: 600,
                  color: "var(--ink)",
                  margin: 0,
                  lineHeight: 1.3,
                }}>
                  {u.isim}
                  {u.ozel && <Rozet acik={false} />}
                </h3>
                <span style={{
                  fontFamily: "var(--syne), sans-serif",
                  fontSize: "clamp(14px, 1.3vw, 17px)",
                  fontWeight: 800,
                  color: "var(--brown)",
                  flexShrink: 0,
                }}>
                  {fiyatFmt(u.fiyat)}
                </span>
              </div>
              {u.aciklama && (
                <p style={{
                  fontFamily: "var(--lora), serif",
                  fontSize: "clamp(12px, 1vw, 13px)",
                  fontStyle: "italic",
                  color: "rgba(26,22,18,0.5)",
                  margin: "6px 0 0",
                  lineHeight: 1.6,
                }}>
                  {u.aciklama}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── ZİGZAG LAYOUT — Sandviçler ────────────────────── */
function ZigzagPanel({ kat }: { kat: MenuKategori }) {
  const urunler = kat.urunler ?? [];
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div style={{ padding: "24px 0" }}>
        {urunler.map((u, i) => (
          <div key={i} style={{
            padding: "20px 20px",
            borderBottom: i < urunler.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
          }}>
            {u.gorsel && (
              <div style={{
                width: "100%",
                aspectRatio: "4/3",
                borderRadius: 18,
                overflow: "hidden",
                position: "relative",
                boxShadow: "0 12px 36px rgba(0,0,0,0.3)",
                marginBottom: 16,
              }}>
                <Image src={u.gorsel} alt={u.isim} fill unoptimized style={{ objectFit: "cover" }} />
              </div>
            )}
            {u.ozel && (
              <span style={{
                fontFamily: "var(--caveat), cursive",
                fontSize: 12,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.4)",
                display: "block",
                marginBottom: 8,
              }}>
                ✦ &nbsp; öne çıkan
              </span>
            )}
            <h3 style={{
              fontFamily: "var(--lora), serif",
              fontSize: "clamp(22px, 6vw, 32px)",
              fontWeight: 600,
              color: "white",
              margin: "0 0 8px",
              lineHeight: 1.2,
            }}>
              {u.isim}
            </h3>
            {u.aciklama && (
              <p style={{
                fontFamily: "var(--lora), serif",
                fontSize: 14,
                fontStyle: "italic",
                color: "rgba(255,255,255,0.55)",
                margin: "0 0 12px",
                lineHeight: 1.65,
              }}>
                {u.aciklama}
              </p>
            )}
            <span style={{
              fontFamily: "var(--syne), sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: "rgba(255,255,255,0.9)",
              letterSpacing: "-0.01em",
            }}>
              {fiyatFmt(u.fiyat)}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ padding: "clamp(32px, 5vw, 64px) 0" }}>
      {urunler.map((u, i) => {
        const fotSagda = i % 2 === 0;
        return (
          <div key={i} style={{
            display: "flex",
            flexDirection: fotSagda ? "row" : "row-reverse",
            alignItems: "center",
            gap: "clamp(20px, 4vw, 56px)",
            padding: "clamp(28px, 4vw, 52px) clamp(24px, 7vw, 100px)",
            borderBottom: i < urunler.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
          }}>
            {/* Görsel */}
            {u.gorsel ? (
              <div style={{
                flexShrink: 0,
                width: "clamp(160px, 32vw, 420px)",
                aspectRatio: "4/3",
                borderRadius: "clamp(16px, 1.8vw, 24px)",
                overflow: "hidden",
                position: "relative",
                boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
              }}>
                <Image src={u.gorsel} alt={u.isim} fill unoptimized style={{ objectFit: "cover" }} />
              </div>
            ) : (
              <div style={{
                flexShrink: 0,
                width: "clamp(160px, 32vw, 420px)",
                aspectRatio: "4/3",
                borderRadius: "clamp(16px, 1.8vw, 24px)",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
              }} />
            )}
            {/* Metin */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {u.ozel && (
                <span style={{
                  fontFamily: "var(--caveat), cursive",
                  fontSize: 13,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                  display: "block",
                  marginBottom: 10,
                }}>
                  ✦ &nbsp; öne çıkan
                </span>
              )}
              <h3 style={{
                fontFamily: "var(--lora), serif",
                fontSize: "clamp(22px, 3.2vw, 44px)",
                fontWeight: 600,
                color: "white",
                margin: "0 0 12px",
                lineHeight: 1.2,
              }}>
                {u.isim}
              </h3>
              {u.aciklama && (
                <p style={{
                  fontFamily: "var(--lora), serif",
                  fontSize: "clamp(13px, 1.1vw, 15px)",
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.55)",
                  margin: "0 0 20px",
                  lineHeight: 1.7,
                  maxWidth: "42ch",
                }}>
                  {u.aciklama}
                </p>
              )}
              <span style={{
                fontFamily: "var(--syne), sans-serif",
                fontSize: "clamp(20px, 2.4vw, 30px)",
                fontWeight: 800,
                color: "rgba(255,255,255,0.9)",
                letterSpacing: "-0.01em",
              }}>
                {fiyatFmt(u.fiyat)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── SPLIT LAYOUT — Bagel & Pretzel ────────────────── */
function SplitPanel({ kat }: { kat: MenuKategori }) {
  const gruplar = kat.altGruplar ?? [];
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
      minHeight: "60vh",
    }}>
      {gruplar.map((g, gi) => (
        <div key={gi} style={{
          padding: "clamp(32px, 5vw, 64px) clamp(24px, 5vw, 64px)",
          borderRight: gi === 0 ? "1px solid rgba(26,22,18,0.06)" : "none",
          background: gi === 0 ? "#FAF7F2" : "#F0EBE3",
        }}>
          {/* Grup başlığı */}
          <h3 style={{
            fontFamily: "var(--lora), serif",
            fontSize: "clamp(28px, 4vw, 52px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "var(--brown)",
            margin: "0 0 clamp(16px, 2vw, 24px)",
            lineHeight: 1.1,
          }}>
            {g.baslik}
          </h3>
          {/* Görsel */}
          {g.gorsel && (
            <div style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16/9",
              borderRadius: "clamp(12px, 1.2vw, 18px)",
              overflow: "hidden",
              marginBottom: "clamp(20px, 2.5vw, 32px)",
              boxShadow: "0 8px 32px rgba(26,22,18,0.10)",
            }}>
              <Image src={g.gorsel} alt={g.baslik} fill unoptimized style={{ objectFit: "cover" }} />
            </div>
          )}
          {/* Ürün listesi */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {g.urunler.map((u, ui) => (
              <div key={ui} style={{
                display: "flex",
                alignItems: "center",
                padding: "clamp(12px, 1.4vw, 18px) 0",
                borderBottom: ui < g.urunler.length - 1 ? "1px solid rgba(26,22,18,0.07)" : "none",
                gap: 14,
              }}>
                {u.gorsel && (
                  <div style={{
                    flexShrink: 0,
                    width: 56,
                    height: 56,
                    borderRadius: 10,
                    overflow: "hidden",
                    position: "relative",
                    border: "1px solid rgba(26,22,18,0.08)",
                  }}>
                    <Image src={u.gorsel} alt={u.isim} fill unoptimized style={{ objectFit: "cover" }} />
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{
                    fontFamily: "var(--lora), serif",
                    fontSize: "clamp(14px, 1.3vw, 17px)",
                    fontWeight: 600,
                    color: "var(--ink)",
                    display: "block",
                  }}>
                    {u.isim}
                    {u.ozel && <Rozet acik={false} />}
                  </span>
                  {u.aciklama && (
                    <span style={{
                      fontFamily: "var(--lora), serif",
                      fontSize: 12,
                      fontStyle: "italic",
                      color: "rgba(26,22,18,0.45)",
                      marginTop: 3,
                      display: "block",
                      lineHeight: 1.5,
                    }}>
                      {u.aciklama}
                    </span>
                  )}
                </div>
                <span style={{
                  fontFamily: "var(--syne), sans-serif",
                  fontSize: "clamp(13px, 1.2vw, 16px)",
                  fontWeight: 800,
                  color: "var(--brown)",
                  flexShrink: 0,
                }}>
                  {fiyatFmt(u.fiyat)}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── LİSTE LAYOUT — Öğün & İçecekler ──────────────── */
function ListePanel({ kat }: { kat: MenuKategori }) {
  const gruplar = kat.altGruplar ?? [];
  const acik = kat.yazAcik;
  const metin = acik ? "rgba(255,255,255,0.88)" : "var(--ink)";
  const metinSoluk = acik ? "rgba(255,255,255,0.45)" : "rgba(26,22,18,0.45)";
  const ayrac = acik ? "rgba(255,255,255,0.08)" : "rgba(26,22,18,0.07)";
  const grupBg = acik ? "rgba(255,255,255,0.04)" : "rgba(26,22,18,0.02)";
  const gridCols = gruplar.length >= 2 ? "repeat(auto-fit, minmax(280px, 1fr))" : "1fr";

  return (
    <div style={{ padding: "clamp(32px, 5vw, 64px) clamp(24px, 6vw, 80px)" }}>
      <div style={{ display: "grid", gridTemplateColumns: gridCols, gap: "clamp(16px, 3vw, 40px)" }}>
        {gruplar.map((g, gi) => (
          <div key={gi} style={{
            background: grupBg,
            borderRadius: "clamp(14px, 1.4vw, 20px)",
            padding: "clamp(20px, 2.5vw, 32px)",
            border: `1px solid ${ayrac}`,
          }}>
            <h3 style={{
              fontFamily: "var(--lora), serif",
              fontSize: "clamp(20px, 2.4vw, 30px)",
              fontWeight: 400,
              fontStyle: "italic",
              color: acik ? "rgba(255,255,255,0.9)" : "var(--brown)",
              margin: "0 0 clamp(16px, 2vw, 24px)",
              paddingBottom: "clamp(12px, 1.5vw, 18px)",
              borderBottom: `1px solid ${ayrac}`,
            }}>
              {g.baslik}
            </h3>
            {g.urunler.map((u, ui) => (
              <div key={ui} style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "clamp(10px, 1.2vw, 14px) 0",
                borderBottom: ui < g.urunler.length - 1 ? `1px solid ${ayrac}` : "none",
              }}>
                {/* Küçük görsel thumbnail */}
                {u.gorsel && (
                  <div style={{
                    flexShrink: 0,
                    width: 52,
                    height: 52,
                    borderRadius: 10,
                    overflow: "hidden",
                    position: "relative",
                    border: acik ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(26,22,18,0.08)",
                  }}>
                    <Image src={u.gorsel} alt={u.isim} fill unoptimized style={{ objectFit: "cover" }} />
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  {/* Noktalı çizgi efekti */}
                  <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span style={{
                      fontFamily: "var(--lora), serif",
                      fontSize: "clamp(13px, 1.2vw, 15px)",
                      fontWeight: u.ozel ? 700 : 400,
                      color: metin,
                      whiteSpace: "nowrap",
                    }}>
                      {u.isim}
                    </span>
                    <span style={{
                      flex: 1,
                      height: 1,
                      background: `repeating-linear-gradient(to right, ${metinSoluk} 0, ${metinSoluk} 2px, transparent 2px, transparent 8px)`,
                      marginBottom: 2,
                      minWidth: 16,
                    }} />
                    <span style={{
                      fontFamily: "var(--syne), sans-serif",
                      fontSize: "clamp(13px, 1.1vw, 15px)",
                      fontWeight: 800,
                      color: acik ? "rgba(255,255,255,0.75)" : "var(--brown)",
                      flexShrink: 0,
                      fontVariantNumeric: "tabular-nums",
                    }}>
                      {fiyatFmt(u.fiyat)}
                    </span>
                  </div>
                  {u.aciklama && (
                    <span style={{
                      display: "block",
                      fontFamily: "var(--lora), serif",
                      fontSize: 11,
                      fontStyle: "italic",
                      color: metinSoluk,
                      marginTop: 2,
                      lineHeight: 1.5,
                    }}>
                      {u.aciklama}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── KARMA LAYOUT — Tatlılar ────────────────────────── */
function KarmaPanel({ kat }: { kat: MenuKategori }) {
  const [vitrin, bunlar, doughnut] = kat.altGruplar ?? [];
  const isMobile = useIsMobile();
  return (
    <div style={{ padding: "clamp(32px, 5vw, 64px) clamp(24px, 6vw, 80px)" }}>
      {/* Vitrin Seçkileri — foto kartları */}
      <div style={{ marginBottom: "clamp(40px, 5vw, 64px)" }}>
        <p style={{
          fontFamily: "var(--caveat), cursive",
          fontSize: 13,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--brown)",
          margin: "0 0 20px",
          opacity: 0.7,
        }}>
          ✦ &nbsp; {vitrin?.baslik}
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(clamp(150px, 18vw, 220px), 1fr))",
          gap: "clamp(12px, 1.5vw, 20px)",
        }}>
          {vitrin?.urunler.map((u, i) => (
            <div key={i} style={{
              background: "white",
              borderRadius: "clamp(14px, 1.4vw, 20px)",
              overflow: "hidden",
              boxShadow: "0 2px 20px rgba(26,22,18,0.07)",
              border: "1px solid rgba(26,22,18,0.05)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(26,22,18,0.13)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 20px rgba(26,22,18,0.07)"; }}
            >
              {u.gorsel && (
                <div style={{ position: "relative", width: "100%", aspectRatio: "1/1", overflow: "hidden" }}>
                  <Image src={u.gorsel} alt={u.isim} fill unoptimized style={{ objectFit: "cover" }} />
                </div>
              )}
              <div style={{ padding: "clamp(10px, 1.2vw, 16px)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
                  <h3 style={{
                    fontFamily: "var(--lora), serif",
                    fontSize: "clamp(13px, 1.2vw, 15px)",
                    fontWeight: 600,
                    color: "var(--ink)",
                    margin: 0,
                    lineHeight: 1.3,
                  }}>
                    {u.isim}
                    {u.ozel && <Rozet acik={false} />}
                  </h3>
                  <span style={{
                    fontFamily: "var(--syne), sans-serif",
                    fontSize: "clamp(13px, 1.1vw, 15px)",
                    fontWeight: 800,
                    color: "var(--brown)",
                    flexShrink: 0,
                  }}>
                    {fiyatFmt(u.fiyat)}
                  </span>
                </div>
                {u.aciklama && (
                  <p style={{
                    fontFamily: "var(--lora), serif",
                    fontSize: 11,
                    fontStyle: "italic",
                    color: "rgba(26,22,18,0.45)",
                    margin: "5px 0 0",
                    lineHeight: 1.55,
                  }}>
                    {u.aciklama}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alt iki sütun — Bun'lar & Doughnut */}
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? 16 : "clamp(16px, 3vw, 40px)",
      }}>
        {[bunlar, doughnut].filter(Boolean).map((g, gi) => (
          <div key={gi} style={{
            background: "white",
            borderRadius: "clamp(14px, 1.4vw, 20px)",
            padding: "clamp(20px, 2.5vw, 32px)",
            border: "1px solid rgba(26,22,18,0.05)",
            boxShadow: "0 2px 20px rgba(26,22,18,0.05)",
          }}>
            <h3 style={{
              fontFamily: "var(--lora), serif",
              fontSize: "clamp(18px, 2vw, 24px)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "var(--brown)",
              margin: "0 0 clamp(14px, 1.8vw, 20px)",
              paddingBottom: "clamp(10px, 1.2vw, 14px)",
              borderBottom: "1px solid rgba(26,22,18,0.07)",
            }}>
              {g?.baslik}
            </h3>
            {g?.urunler.map((u, ui) => (
              <div key={ui} style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "clamp(9px, 1vw, 12px) 0",
                borderBottom: ui < (g?.urunler.length ?? 0) - 1 ? "1px solid rgba(26,22,18,0.06)" : "none",
              }}>
                {u.gorsel && (
                  <div style={{
                    flexShrink: 0,
                    width: 44,
                    height: 44,
                    borderRadius: 8,
                    overflow: "hidden",
                    position: "relative",
                    border: "1px solid rgba(26,22,18,0.08)",
                  }}>
                    <Image src={u.gorsel} alt={u.isim} fill unoptimized style={{ objectFit: "cover" }} />
                  </div>
                )}
                <div style={{ flex: 1, display: "flex", alignItems: "baseline", gap: 6, minWidth: 0 }}>
                  <span style={{
                    fontFamily: "var(--lora), serif",
                    fontSize: "clamp(13px, 1.1vw, 14px)",
                    color: "var(--ink)",
                    fontWeight: u.ozel ? 700 : 400,
                    whiteSpace: "nowrap",
                  }}>
                    {u.isim}
                    {u.ozel && <Rozet acik={false} />}
                  </span>
                  <span style={{
                    flex: 1,
                    height: 1,
                    background: "repeating-linear-gradient(to right, rgba(26,22,18,0.2) 0, rgba(26,22,18,0.2) 2px, transparent 2px, transparent 8px)",
                    marginBottom: 2,
                    minWidth: 12,
                  }} />
                  <span style={{
                    fontFamily: "var(--syne), sans-serif",
                    fontSize: "clamp(12px, 1vw, 14px)",
                    fontWeight: 800,
                    color: "var(--brown)",
                    flexShrink: 0,
                    fontVariantNumeric: "tabular-nums",
                  }}>
                    {fiyatFmt(u.fiyat)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Panel seçici ───────────────────────────────────── */
function PanelIcerik({ kat }: { kat: MenuKategori }) {
  switch (kat.tip) {
    case "kart":   return <KartPanel   kat={kat} />;
    case "zigzag": return <ZigzagPanel kat={kat} />;
    case "split":  return <SplitPanel  kat={kat} />;
    case "liste":  return <ListePanel  kat={kat} />;
    case "karma":  return <KarmaPanel  kat={kat} />;
    default:       return null;
  }
}

/* ─── ANA SAYFA ──────────────────────────────────────── */
function MenuIcerik() {
  const isMobile = useIsMobile();
  const searchParams          = useSearchParams();
  const baslangicIdx          = () => {
    const kat = searchParams.get("kat");
    if (!kat) return 0;
    const idx = MENU.findIndex(k => k.slug === kat);
    return idx >= 0 ? idx : 0;
  };

  const [aktif, setAktif]     = useState(baslangicIdx);
  const [render, setRender]   = useState(baslangicIdx);
  const navPillRef            = useRef<HTMLSpanElement>(null);
  const navBtnRefs            = useRef<(HTMLButtonElement | null)[]>([]);
  const icerikRef             = useRef<HTMLDivElement>(null);
  const geciyorRef            = useRef(false);
  const navRef                = useRef<HTMLDivElement>(null);

  /* Pill konumunu güncelle — CSS left kullan (transform yok, doğrudan pozisyon) */
  function gecPill(idx: number, anlik = false) {
    const btn       = navBtnRefs.current[idx];
    const pill      = navPillRef.current;
    const container = pill?.parentElement as HTMLElement | null;
    if (!btn || !pill || !container) return;
    // getBoundingClientRect farkı + scrollLeft = container içindeki gerçek DOM konumu
    const cRect = container.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    const left  = bRect.left - cRect.left + container.scrollLeft;
    const w     = btn.offsetWidth;
    if (anlik) {
      gsap.set(pill, { left, width: w });
    } else {
      gsap.to(pill, { left, width: w, duration: 0.4, ease: "power3.inOut" });
    }
  }

  /* Kategori geçişi — fade out → state değiştir → fade in */
  function gec(idx: number) {
    if (idx === aktif || geciyorRef.current) return;
    geciyorRef.current = true;
    setAktif(idx);
    gecPill(idx);

    const el = icerikRef.current;
    if (!el) { setRender(idx); geciyorRef.current = false; return; }

    gsap.to(el, {
      opacity: 0,
      y: 10,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        setRender(idx);
        // Kategori nav'ın hemen altına (içeriğin başına) scroll
        const navEl = navRef.current;
        if (navEl) {
          const navBottom = navEl.getBoundingClientRect().bottom + window.scrollY;
          window.scrollTo({ top: navBottom, behavior: "instant" });
        }
        gsap.fromTo(el,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.28, ease: "power2.out",
            onComplete: () => { geciyorRef.current = false; } }
        );
      },
    });
  }

  /* Mount: pill başlangıç konumu */
  useEffect(() => {
    gecPill(baslangicIdx(), true);
  }, []);

  const aktifKat = MENU[aktif];
  const renderKat = MENU[render];

  return (
    <>
      <Navbar />

      {/* ─── Hero ─────────────────────────────────── */}
      <section style={{
        background: "var(--brown)",
        paddingTop: "calc(72px + clamp(48px, 8vw, 96px))",
        paddingBottom: "clamp(40px, 6vw, 72px)",
        paddingLeft: "clamp(24px, 8vw, 100px)",
        paddingRight: "clamp(24px, 8vw, 100px)",
        position: "relative",
        overflow: "hidden",
      }}>
        <span style={{
          position: "absolute",
          right: "-0.06em",
          bottom: "-0.12em",
          fontFamily: "var(--syne), sans-serif",
          fontWeight: 800,
          fontSize: "clamp(120px, 22vw, 300px)",
          color: "rgba(255,255,255,0.04)",
          lineHeight: 1,
          userSelect: "none",
          letterSpacing: "-0.03em",
          pointerEvents: "none",
        }}>
          MENÜ
        </span>
        <p style={{
          fontFamily: "var(--caveat), cursive",
          fontSize: "clamp(13px, 1.2vw, 16px)",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.5)",
          margin: "0 0 16px",
        }}>
          ✦ &nbsp; pazar bakery &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "var(--lora), serif",
          fontSize: "clamp(40px, 7vw, 96px)",
          fontWeight: 400,
          fontStyle: "italic",
          color: "white",
          margin: "0 0 16px",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
        }}>
          Her gün taze,<br />her gün{" "}
          <em style={{ fontStyle: "normal", color: "rgba(255,255,255,0.5)" }}>farklı.</em>
        </h1>
        <p style={{
          fontFamily: "var(--lora), serif",
          fontSize: "clamp(14px, 1.3vw, 17px)",
          fontStyle: "italic",
          color: "rgba(255,255,255,0.55)",
          margin: 0,
          maxWidth: "48ch",
        }}>
          Fiyatlarımız günlük mevsim malzemelerine göre değişebilir.
        </p>
      </section>

      {/* ─── Kategori Nav ─────────────────────────── */}
      <div ref={navRef} style={{
        position: "sticky",
        top: isMobile ? 60 : 72,
        zIndex: 50,
        background: "white",
        borderBottom: "1px solid rgba(26,22,18,0.08)",
        boxShadow: "0 4px 24px rgba(26,22,18,0.06)",
      }}>
        {isMobile ? (
          /* Mobil: 2 satır — her satır tam genişlik, eşit dağılım */
          <div style={{ padding: "8px 12px 10px", display: "flex", flexDirection: "column", gap: 6 }}>
            {[MENU.slice(0, 4), MENU.slice(4)].map((satir, si) => (
              <div key={si} style={{ display: "flex", gap: 6 }}>
                {satir.map((k) => {
                  const i = MENU.indexOf(k);
                  return (
                    <button
                      key={k.slug}
                      ref={el => { navBtnRefs.current[i] = el; }}
                      onClick={() => gec(i)}
                      style={{
                        flex: 1,
                        fontFamily: "var(--lora), serif",
                        fontSize: 12,
                        fontStyle: i === aktif ? "italic" : "normal",
                        fontWeight: i === aktif ? 700 : 400,
                        color: i === aktif ? "white" : "rgba(26,22,18,0.55)",
                        background: i === aktif ? "var(--brown)" : "rgba(26,22,18,0.05)",
                        border: i === aktif ? "1px solid var(--brown)" : "1px solid rgba(26,22,18,0.1)",
                        borderRadius: 999,
                        cursor: "pointer",
                        padding: "7px 4px",
                        transition: "all 0.25s",
                        outline: "none",
                        letterSpacing: "0.01em",
                        whiteSpace: "nowrap",
                        textAlign: "center",
                      }}
                    >
                      {k.isim}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          /* Desktop: yatay kaydırmalı alt çizgili tab */
          <div style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 clamp(16px, 4vw, 48px)",
            position: "relative",
            overflowX: "auto",
            scrollbarWidth: "none",
          }}>
            <span ref={navPillRef} style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: 0,
              height: 3,
              background: "var(--brown)",
              borderRadius: "3px 3px 0 0",
              pointerEvents: "none",
              zIndex: 2,
            }} />
            <div style={{ display: "flex", gap: 0, whiteSpace: "nowrap" }}>
              {MENU.map((k, i) => (
                <button
                  key={k.slug}
                  ref={el => { navBtnRefs.current[i] = el; }}
                  onClick={() => gec(i)}
                  style={{
                    fontFamily: "var(--lora), serif",
                    fontSize: "clamp(13px, 1.2vw, 15px)",
                    fontStyle: i === aktif ? "italic" : "normal",
                    fontWeight: i === aktif ? 700 : 400,
                    color: i === aktif ? "var(--brown)" : "rgba(26,22,18,0.5)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "clamp(14px, 1.8vw, 20px) clamp(14px, 2vw, 24px)",
                    transition: "color 0.25s",
                    letterSpacing: "0.01em",
                    outline: "none",
                  }}
                  onMouseEnter={e => { if (i !== aktif) e.currentTarget.style.color = "var(--brown)"; }}
                  onMouseLeave={e => { if (i !== aktif) e.currentTarget.style.color = "rgba(26,22,18,0.5)"; }}
                >
                  {k.isim}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ─── İçerik Alanı ─────────────────────────── */}
      <div style={{
        background: aktifKat.bgRenk,
        transition: "background 0.4s ease",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Dekoratif arka yazı */}
        <div style={{
          position: "absolute",
          right: "-0.04em",
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "var(--syne), sans-serif",
          fontWeight: 800,
          fontSize: "clamp(80px, 18vw, 240px)",
          color: aktifKat.yazAcik ? "rgba(255,255,255,0.03)" : "rgba(26,22,18,0.03)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: "-0.03em",
          zIndex: 0,
          whiteSpace: "nowrap",
          transition: "color 0.4s",
        }}>
          {aktifKat.ingIsim}
        </div>

        {/* Kategori başlığı */}
        <div style={{
          position: "relative",
          zIndex: 1,
          padding: "clamp(28px, 4vw, 52px) clamp(24px, 6vw, 80px) 0",
          borderBottom: `1px solid ${aktifKat.yazAcik ? "rgba(255,255,255,0.07)" : "rgba(26,22,18,0.07)"}`,
          transition: "border-color 0.4s",
        }}>
          <span style={{
            fontFamily: "var(--caveat), cursive",
            fontSize: "clamp(12px, 1.1vw, 15px)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: aktifKat.yazAcik ? "rgba(255,255,255,0.4)" : "rgba(26,22,18,0.35)",
            display: "block",
            marginBottom: 8,
            transition: "color 0.4s",
          }}>
            ✦ &nbsp; pazar bakery
          </span>
          <h2 style={{
            fontFamily: "var(--lora), serif",
            fontSize: "clamp(32px, 5.5vw, 72px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: aktifKat.yazAcik ? "white" : "var(--ink)",
            margin: "0 0 clamp(20px, 2.5vw, 32px)",
            lineHeight: 1.1,
            transition: "color 0.4s",
          }}>
            {aktifKat.isim}
          </h2>
        </div>

        {/* Aktif panel — sadece render edilen kategori */}
        <div ref={icerikRef} style={{ position: "relative", zIndex: 1 }}>
          <PanelIcerik kat={renderKat} />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default function MenuSayfasi() {
  return (
    <Suspense fallback={null}>
      <MenuIcerik />
    </Suspense>
  );
}
