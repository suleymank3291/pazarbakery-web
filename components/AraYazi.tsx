import CONFIG from "@/lib/config";

const { on, vurgu, alt } = CONFIG.araYazi;

export default function AraYazi() {
  return (
    <section style={{
      background: "var(--brown)",
      padding: "clamp(52px, 8vw, 100px) clamp(24px, 8vw, 120px)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      gap: "clamp(20px, 3vw, 36px)",
    }}>

      {/* Dekoratif çizgi */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: "clamp(32px, 5vw, 64px)", height: 1, background: "rgba(255,255,255,0.25)" }} />
        <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, letterSpacing: "0.4em", fontFamily: "var(--syne), sans-serif", textTransform: "uppercase" }}>pazar bakery</span>
        <div style={{ width: "clamp(32px, 5vw, 64px)", height: 1, background: "rgba(255,255,255,0.25)" }} />
      </div>

      {/* Ana başlık */}
      <h2 style={{
        fontFamily: "var(--lora), serif",
        fontSize: "clamp(36px, 6.5vw, 92px)",
        fontWeight: 400,
        color: "white",
        margin: 0,
        lineHeight: 1.1,
        maxWidth: "16ch",
      }}>
        {on}{" "}
        <em style={{ fontStyle: "italic", color: "rgba(255,255,255,0.55)" }}>{vurgu}</em>
      </h2>

      {/* Alt cümle */}
      <p style={{
        fontFamily: "var(--lora), serif",
        fontSize: "clamp(14px, 1.4vw, 20px)",
        color: "rgba(255,255,255,0.60)",
        lineHeight: 1.75,
        margin: 0,
        maxWidth: "52ch",
        fontWeight: 400,
        fontStyle: "italic",
      }}>
        {alt}
      </p>

    </section>
  );
}
