import { useState, useEffect } from 'react'

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const fn = e => setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);
 
  const avatars = [
    { initials: "AK", color: "#6366f1", x: "8%", y: "20%", label: "Alex K.", delay: "0s" },
    { initials: "SJ", color: "#a855f7", x: "85%", y: "15%", label: "Sara J.", delay: "0.5s" },
    { initials: "MR", color: "#06b6d4", x: "90%", y: "75%", label: "Mike R.", delay: "1s" },
    { initials: "PL", color: "#f59e0b", x: "5%", y: "78%", label: "Priya L.", delay: "1.5s" },
  ];
 
  return (
    <section style={{
      minHeight: "100vh", position: "relative", overflow: "hidden",
      background: "linear-gradient(160deg, #050714 0%, #0c0e2a 40%, #0a0520 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexDirection: "column",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&family=Space+Mono&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes floatUp {
          0%,100% { transform: translateY(0) scale(1); opacity:0.4; }
          50% { transform: translateY(-30px) scale(1.1); opacity:0.7; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:0.6; } 50% { opacity:1; } }
        @keyframes fadeSlideUp {
          from { opacity:0; transform: translateY(30px); }
          to { opacity:1; transform: translateY(0); }
        }
        @keyframes avatarFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes ripple {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.5); opacity: 0; }
        }
        @keyframes borderGlow {
          0%,100% { box-shadow: 0 0 20px rgba(99,102,241,0.3), inset 0 0 20px rgba(99,102,241,0.05); }
          50% { box-shadow: 0 0 40px rgba(168,85,247,0.4), inset 0 0 30px rgba(168,85,247,0.08); }
        }
        @keyframes waveBar {
          0%,100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1); }
        }
        @keyframes connectionLine {
          0%,100% { opacity: 0.2; }
          50% { opacity: 0.8; }
        }
        .hero-cta-btn:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 20px 40px rgba(99,102,241,0.5) !important; }
        .hero-cta-btn { transition: all 0.3s ease !important; }
        .secondary-btn:hover { background: rgba(99,102,241,0.15) !important; border-color: rgba(99,102,241,0.6) !important; }
        .secondary-btn { transition: all 0.3s ease !important; }
        .feature-card:hover { transform: translateY(-8px); border-color: rgba(99,102,241,0.5) !important; box-shadow: 0 30px 60px rgba(0,0,0,0.4), 0 0 40px rgba(99,102,241,0.1) !important; }
        .feature-card { transition: all 0.4s ease !important; }
        .stat-card:hover { transform: scale(1.05); }
        .stat-card { transition: transform 0.3s ease !important; }
        .plan-card:hover { transform: translateY(-6px); }
        .plan-card { transition: all 0.3s ease !important; }
      `}</style>
 
      {/* Animated grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)"
      }} />
 
      {/* Orbs */}
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", top: -100, left: -100, transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)`, transition: "transform 0.5s ease" }} />
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)", bottom: -50, right: -50, transform: `translate(${-mousePos.x * 20}px, ${-mousePos.y * 20}px)`, transition: "transform 0.5s ease" }} />
 
      {/* Floating avatars */}
      {avatars.map(a => (
        <div key={a.initials} style={{
          position: "absolute", left: a.x, top: a.y,
          animation: `avatarFloat 4s ${a.delay} ease-in-out infinite`
        }}>
          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute", inset: -4, borderRadius: "50%",
              background: a.color, opacity: 0.3,
              animation: "ripple 2s infinite"
            }} />
            <div style={{
              width: 52, height: 52, borderRadius: "50%",
              background: `linear-gradient(135deg, ${a.color}, ${a.color}99)`,
              border: `2px solid ${a.color}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "#fff", fontSize: 14,
              boxShadow: `0 0 20px ${a.color}60`
            }}>{a.initials}</div>
            <div style={{
              position: "absolute", top: "110%", left: "50%", transform: "translateX(-50%)",
              background: "rgba(5,7,20,0.9)", border: "1px solid rgba(255,255,255,0.1)",
              padding: "3px 10px", borderRadius: 20,
              fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.8)",
              whiteSpace: "nowrap", marginTop: 4,
              display: "flex", alignItems: "center", gap: 5
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
              {a.label}
            </div>
          </div>
        </div>
      ))}
 
      {/* Hero content */}
      <div style={{ textAlign: "center", maxWidth: 800, padding: "0 2rem", position: "relative", zIndex: 10, animation: "fadeSlideUp 1s ease both" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)",
          borderRadius: 100, padding: "6px 16px", marginBottom: "2rem",
          fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#a5b4fc"
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#6366f1", animation: "pulse 2s infinite", display: "inline-block" }} />
          Now with AI-powered backgrounds & noise cancellation
        </div>
 
        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: "clamp(3rem, 7vw, 5.5rem)", lineHeight: 1.05,
          margin: "0 0 1.5rem", letterSpacing: "-2px",
          background: "linear-gradient(135deg, #ffffff 30%, #a5b4fc 70%, #c084fc 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>
          Connect Faces,<br />Not Just Voices.
        </h1>
 
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: 20, lineHeight: 1.7,
          color: "rgba(255,255,255,0.55)", margin: "0 auto 3rem", maxWidth: 560
        }}>
          Ultra-HD video calls with real-time collaboration, AI transcription, and enterprise-grade security — built for teams that move fast.
        </p>
 
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="hero-cta-btn" style={{
            padding: "16px 36px", borderRadius: 12, border: "none",
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            color: "#fff", fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600, fontSize: 16, cursor: "pointer",
            boxShadow: "0 10px 30px rgba(99,102,241,0.4)"
          }}>Start for free — no credit card</button>
          <button className="secondary-btn" style={{
            padding: "16px 36px", borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(255,255,255,0.05)", color: "#fff",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 16, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 8
          }}>
            <span style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(99,102,241,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>▶</span>
            Watch demo
          </button>
        </div>
 
        <div style={{ marginTop: "3rem", display: "flex", justifyContent: "center", gap: "2.5rem", flexWrap: "wrap" }}>
          {[["4.9★", "App Store"], ["500K+", "Active teams"], ["99.99%", "Uptime SLA"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#fff" }}>{num}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
