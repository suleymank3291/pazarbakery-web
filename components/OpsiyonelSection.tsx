import Image from "next/image";

/* ─── Yapılandırma ────────────────────────────────────────────────────── */
const KLASOR  = "/medya/serit/";
const SAYI    = 18; // serit-1.jpg … serit-18.jpg

// 3 sıra — her biri 6 kart
const SATIRLAR: { kartlar: number[]; yon: "sol" | "sag"; hiz: number; boyut: "buyuk" | "kucuk" }[] = [
  { kartlar: [1,  2,  3,  4,  5,  6],  yon: "sag", hiz: 36, boyut: "kucuk" },
  { kartlar: [7,  8,  9,  10, 11, 12], yon: "sol", hiz: 28, boyut: "buyuk" },
  { kartlar: [13, 14, 15, 16, 17, 18], yon: "sag", hiz: 42, boyut: "kucuk" },
];

/* ─── Şerit satırı ───────────────────────────────────────────────────── */
function Serit({ kartlar, yon, hiz, boyut }: typeof SATIRLAR[number]) {
  const genislik  = boyut === "buyuk" ? "clamp(220px,22vw,320px)" : "clamp(140px,14vw,200px)";
  const yukseklik = boyut === "buyuk" ? "clamp(165px,16.5vw,240px)" : "clamp(105px,10.5vw,150px)";

  /*
   * Büyük kartlar 2× kopya, küçük kartlar 4× kopya.
   * Her durumda aynı seritSol/seritSag (-50%) keyframe'i çalışır.
   * 4× → toplam genişlik 4 set, -50% = 2 set kaydırma → copy3 copy1 ile özdeş → kesme yok.
   */
  const kopyaSayisi = boyut === "buyuk" ? 2 : 4;
  const animName    = yon === "sol" ? "seritSol" : "seritSag";

  const doubled = Array.from({ length: kopyaSayisi }, () => kartlar).flat();

  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      {/* Sis maskeleri */}
      <div style={{ position:"absolute", left:0, top:0, bottom:0, width:"10vw", zIndex:2,
        background:"linear-gradient(to right, var(--brown), transparent)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", right:0, top:0, bottom:0, width:"10vw", zIndex:2,
        background:"linear-gradient(to left, var(--brown), transparent)", pointerEvents:"none" }} />

      <div style={{
        display: "flex",
        width: "max-content",
        gap: "clamp(8px, 0.8vw, 12px)",
        padding: "0 6px",
        animation: `${animName} ${hiz}s linear infinite`,
      }}>
        {doubled.map((n, i) => (
          <div
            key={i}
            style={{
              flexShrink: 0,
              width: genislik,
              height: yukseklik,
              borderRadius: "clamp(10px, 1vw, 16px)",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Image
              src={`${KLASOR}serit-${n}.webp`}
              alt=""
              fill
              unoptimized
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Ana component ──────────────────────────────────────────────────── */
export default function OpsiyonelSection() {
  return (
    <section style={{
      background: "var(--brown)",
      padding: "clamp(48px, 7vw, 88px) 0",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: "clamp(10px, 1vw, 14px)",
    }}>

      {SATIRLAR.map((satir, i) => (
        <Serit key={i} {...satir} />
      ))}
    </section>
  );
}
