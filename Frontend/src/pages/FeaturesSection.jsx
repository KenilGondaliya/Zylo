import React from 'react';

export default function FeaturesSection() {
  const features = [
    {
      icon: "🧠",
      title: "AI Transcription & Summaries",
      desc: "Never take notes again. NexMeet transcribes every conversation in real-time and delivers smart summaries with action items.",
      color: "#6366f1",
      tag: "AI-Powered"
    },
    {
      icon: "🔐",
      title: "End-to-End Encryption",
      desc: "Military-grade E2E encryption protects every call. Zero-knowledge architecture means even we can't access your meetings.",
      color: "#10b981",
      tag: "Security"
    },
    {
      icon: "📡",
      title: "4K Ultra-HD Streaming",
      desc: "Experience crystal-clear 4K video with adaptive bitrate. Looks stunning even on unstable connections.",
      color: "#06b6d4",
      tag: "Quality"
    },
    {
      icon: "🎨",
      title: "Virtual Studio Backgrounds",
      desc: "AI-powered backgrounds with real-time blur, custom scenes, and green screen — no physical setup required.",
      color: "#a855f7",
      tag: "AI-Powered"
    },
    {
      icon: "🔇",
      title: "Noise Cancellation AI",
      desc: "Advanced neural network filters eliminate background noise, echo, and distractions in real time — from coffee shops to construction sites.",
      color: "#f59e0b",
      tag: "AI-Powered"
    },
    {
      icon: "🌐",
      title: "Live Translation (40+ Languages)",
      desc: "Break language barriers with real-time multilingual translation. Captions in any language your team speaks.",
      color: "#ec4899",
      tag: "Global"
    },
  ];
 
  return (
    <section style={{ background: "#050714", padding: "8rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#6366f1", letterSpacing: 3, textTransform: "uppercase", fontWeight: 600 }}>Everything you need</span>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "#fff", margin: "0.75rem 0 1rem", letterSpacing: "-1px" }}>
            Features that feel like<br />magic ✦
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: "rgba(255,255,255,0.45)", maxWidth: 480, margin: "0 auto" }}>
            Every feature carefully crafted to make your video calls feel effortless.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {features.map((f) => (
            <div key={f.title} className="feature-card" style={{
              background: "linear-gradient(160deg, #0c0e22, #080a1a)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20, padding: "2rem",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)"
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: `${f.color}20`, border: `1px solid ${f.color}40`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24
                }}>{f.icon}</div>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600,
                  color: f.color, background: `${f.color}20`,
                  border: `1px solid ${f.color}40`,
                  padding: "4px 10px", borderRadius: 100, letterSpacing: 0.5
                }}>{f.tag}</span>
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: "#fff", margin: "0 0 0.75rem", letterSpacing: "-0.3px" }}>{f.title}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
              <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", gap: 6, color: f.color, fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
                Learn more <span style={{ fontSize: 18 }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};