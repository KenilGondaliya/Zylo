import React from 'react'

export default function Footer() {
  return (
    <footer style={{ background: "#040611", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "4rem 2rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⬡</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "#fff" }}>NexMeet</span>
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.35)", lineHeight: 1.7, maxWidth: 260 }}>
            The next generation of video collaboration. Built for teams that demand the best.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: "1.5rem" }}>
            {["𝕏", "in", "▶"].map((s, i) => (
              <div key={i} style={{
                width: 36, height: 36, borderRadius: 8,
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "rgba(255,255,255,0.5)", fontSize: 13, cursor: "pointer"
              }}>{s}</div>
            ))}
          </div>
        </div>
        {[
          ["Product", ["Features", "Pricing", "Download", "Changelog", "Roadmap"]],
          ["Company", ["About", "Blog", "Careers", "Press", "Partners"]],
          ["Legal", ["Privacy", "Terms", "Security", "Cookies", "GDPR"]]
        ].map(([title, links]) => (
          <div key={title}>
            <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13, color: "#fff", margin: "0 0 1rem", letterSpacing: 0.5 }}>{title}</h4>
            {links.map(link => (
              <a key={link} href="#" style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.35)", textDecoration: "none", marginBottom: 8, transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "rgba(255,255,255,0.7)"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.35)"}
              >{link}</a>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.25)" }}>© 2026 NexMeet Inc. All rights reserved.</span>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.25)" }}>Designed with ✦ for remote teams</span>
      </div>
    </div>
  </footer>
)}