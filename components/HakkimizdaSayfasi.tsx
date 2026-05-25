"use client";

import Image from "next/image";
import CONFIG from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

function RenkliMetin({ metin, stil }: { metin: string; stil: string }) {
  if (stil === "italic-brown") return <em style={{ fontStyle: "italic", color: "var(--brown)" }}>{metin}</em>;
  if (stil === "italic-green") return <em style={{ fontStyle: "italic", color: "var(--green)" }}>{metin}</em>;
  if (stil === "bold") return <strong style={{ fontWeight: 700 }}>{metin}</strong>;
  return <>{metin}</>;
}

export default function HakkimizdaSayfasi() {
  const { bolumler } = CONFIG.hakkimizda;
  const isMobile = useIsMobile();

  return (
    <main style={{ background: "var(--white)", paddingTop: 64 }}>

      {/* Sayfa başlığı */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: isMobile ? "40px 24px 32px" : "clamp(60px,8vw,100px) clamp(24px,5vw,64px)", textAlign: "center" }}>
        <span style={{ fontFamily: "var(--caveat), cursive", fontSize: 13, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--brown)", display: "block", marginBottom: isMobile ? 12 : 20 }}>
          hikayemiz
        </span>
        <h1 style={{ fontFamily: "var(--lora), serif", fontSize: isMobile ? "clamp(30px,9vw,44px)" : "clamp(36px,6vw,80px)", color: "var(--ink)", fontWeight: 400, lineHeight: 1.1, margin: 0 }}>
          Pazar Bakery{" "}
          <em style={{ fontStyle: "italic", color: "var(--brown)" }}>hakkında.</em>
        </h1>
      </div>

      {bolumler.map((b, i) => {
        /* Tam genişlik görsel */
        if (b.tip === "tam-gorsel") return (
          <div key={i} style={{ width: "100%", height: isMobile ? "35vh" : "50vh", overflow: "hidden" }}>
            <Image src={b.gorsel!} alt="Pazar Bakery" width={1920} height={800}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
          </div>
        );

        /* Resim + metin bölümü */
        const solda = b.tip === "resim-sol";

        if (isMobile) {
          /* Mobil: resim üstte, metin altta — her zaman aynı sıra */
          return (
            <div key={i} style={{ padding: "36px 24px" }}>
              {/* Resim */}
              <div style={{
                position: "relative", width: "100%", aspectRatio: "4/3",
                borderRadius: 22, overflow: "hidden",
                boxShadow: "0 16px 56px rgba(26,22,18,0.10)",
                marginBottom: 24,
              }}>
                <Image src={b.gorsel!} alt="Pazar Bakery" fill style={{ objectFit: "cover" }} />
              </div>
              {/* Metin */}
              <div>
                {b.baslik && (
                  <h2
                    style={{ fontFamily: "var(--lora), serif", fontSize: "clamp(22px,6vw,32px)", color: "var(--ink)", fontWeight: 400, lineHeight: 1.25, marginBottom: 16 }}
                    dangerouslySetInnerHTML={{
                      __html: b.baslik.replace(/_(.+?)_/g, '<em style="font-style:italic;color:var(--brown)">$1</em>'),
                    }}
                  />
                )}
                <p style={{ fontFamily: "var(--lora), serif", fontSize: 16, color: "rgba(26,22,18,0.72)", lineHeight: 1.85, margin: 0 }}>
                  {b.paragraf?.map((p, j) => <RenkliMetin key={j} metin={p.metin} stil={p.stil} />)}
                </p>
              </div>
            </div>
          );
        }

        /* Desktop: zigzag layout */
        return (
          <div key={i} style={{
            maxWidth: 1280, margin: "0 auto",
            padding: "clamp(60px,10vw,120px) clamp(24px,5vw,64px)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(40px, 6vw, 100px)",
            alignItems: "center",
            direction: solda ? "ltr" : "rtl",
          }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "4/5", borderRadius: 32, overflow: "hidden", boxShadow: "0 24px 80px rgba(26,22,18,0.1)", direction: "ltr" }}>
              <Image src={b.gorsel!} alt="Pazar Bakery" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ direction: "ltr" }}>
              {b.baslik && (
                <h2
                  style={{ fontFamily: "var(--lora), serif", fontSize: "clamp(26px,3.2vw,46px)", color: "var(--ink)", fontWeight: 400, lineHeight: 1.25, marginBottom: 28 }}
                  dangerouslySetInnerHTML={{
                    __html: b.baslik.replace(/_(.+?)_/g, '<em style="font-style:italic;color:var(--brown)">$1</em>'),
                  }}
                />
              )}
              <p style={{ fontFamily: "var(--lora), serif", fontSize: "clamp(16px,1.5vw,18px)", color: "rgba(26,22,18,0.72)", lineHeight: 1.95 }}>
                {b.paragraf?.map((p, j) => <RenkliMetin key={j} metin={p.metin} stil={p.stil} />)}
              </p>
            </div>
          </div>
        );
      })}
    </main>
  );
}
