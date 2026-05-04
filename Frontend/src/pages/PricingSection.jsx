import { useState } from 'react';
export default function PricingSection() {
  const [annual, setAnnual] = useState(true);
  const plans = [
    {
      name: "Free", price: annual ? 0 : 0, features: ["40-min group calls", "100 participants", "5GB cloud storage", "Basic backgrounds", "HD video (720p)"],
      color: "#6b7280", cta: "Get started"
    },
    {
      name: "Pro", price: annual ? 12 : 16, features: ["Unlimited call length", "300 participants", "50GB cloud storage", "AI backgrounds & filters", "4K Ultra HD video", "AI transcription", "Priority support"],
      color: "#6366f1", cta: "Start free trial", popular: true
    },
    {
      name: "Enterprise", price: annual ? 25 : 32, features: ["Unlimited participants", "1TB cloud storage", "Advanced security & compliance", "SSO & LDAP", "Dedicated account manager", "SLA guarantee", "Custom integrations"],
      color: "#a855f7", cta: "Contact sales"
    },
  ];
 
  return (
    <section style={{ background: "#050714", padding: "8rem 2rem" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#6366f1", letterSpacing: 3, textTransform: "uppercase", fontWeight: 600 }}>Pricing</span>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff", margin: "0.75rem 0 2rem", letterSpacing: "-1px" }}>Simple, transparent pricing</h2>
          <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.06)", borderRadius: 100, padding: 4, border: "1px solid rgba(255,255,255,0.08)" }}>
            {["Monthly", "Annual"].map((t) => (
              <button key={t} onClick={() => setAnnual(t === "Annual")} style={{
                padding: "8px 24px", borderRadius: 100, border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500,
                background: (annual ? t === "Annual" : t === "Monthly") ? "linear-gradient(135deg, #6366f1, #a855f7)" : "transparent",
                color: (annual ? t === "Annual" : t === "Monthly") ? "#fff" : "rgba(255,255,255,0.5)",
                transition: "all 0.3s"
              }}>
                {t} {t === "Annual" && <span style={{ fontSize: 11, background: "#22c55e30", color: "#22c55e", padding: "1px 6px", borderRadius: 100, marginLeft: 6 }}>Save 25%</span>}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 20 }}>
          {plans.map((p) => (
            <div key={p.name} className="plan-card" style={{
              background: p.popular ? "linear-gradient(160deg, #141535, #0f1128)" : "linear-gradient(160deg, #0c0e22, #080a1a)",
              border: p.popular ? "1px solid rgba(99,102,241,0.5)" : "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20, padding: "2rem",
              boxShadow: p.popular ? "0 0 60px rgba(99,102,241,0.15)" : "none",
              position: "relative"
            }}>
              {p.popular && (
                <div style={{
                  position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                  background: "linear-gradient(135deg, #6366f1, #a855f7)",
                  color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 12,
                  padding: "4px 16px", borderRadius: 100, whiteSpace: "nowrap"
                }}>Most Popular</div>
              )}
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: p.color, fontWeight: 600, marginBottom: 8 }}>{p.name}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 42, color: "#fff" }}>${p.price}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.4)" }}>/mo per user</span>
                </div>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "1.5rem", marginBottom: "1.5rem" }}>
                {p.features.map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <span style={{ color: p.color, fontSize: 16, flexShrink: 0 }}>✓</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)" }}>{f}</span>
                  </div>
                ))}
              </div>
              <button style={{
                width: "100%", padding: "13px", borderRadius: 12, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 15,
                background: p.popular ? "linear-gradient(135deg, #6366f1, #a855f7)" : "transparent",
                border: p.popular ? "none" : `1px solid ${p.color}50`,
                color: p.popular ? "#fff" : p.color,
                boxShadow: p.popular ? "0 8px 25px rgba(99,102,241,0.4)" : "none"
              }}>{p.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
