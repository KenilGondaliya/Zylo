import React from 'react';

export default function StatsSection() {
  const stats = [
    { value: "200ms", label: "Average latency globally" },
    { value: "4K", label: "Maximum video resolution" },
    { value: "10K+", label: "Max participants per call" },
    { value: "500TB", label: "Recordings processed daily" },
  ];
 
  return (
    <section style={{ background: "#07091a", padding: "6rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 50% 50%, rgba(99,102,241,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 2 }}>
          {stats.map((s, i) => (
            <div key={s.label} className="stat-card" style={{
              textAlign: "center", padding: "3rem 1rem",
              borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.06)" : "none"
            }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#fff", letterSpacing: "-2px", background: "linear-gradient(135deg, #fff, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.value}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.4)", marginTop: 8 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};