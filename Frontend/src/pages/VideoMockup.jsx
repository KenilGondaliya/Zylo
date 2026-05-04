import { useState } from "react";

export default function VideoMockup() {
  const [activeMic, setActiveMic] = useState(true);
  const [activeCamera, setActiveCamera] = useState(true);
  const [activeHand, setActiveHand] = useState(false);

  const participants = [
    {
      name: "You",
      initials: "ME",
      color: "#6366f1",
      speaking: true,
      muted: false,
    },
    {
      name: "Sarah Chen",
      initials: "SC",
      color: "#a855f7",
      speaking: false,
      muted: false,
    },
    {
      name: "James Wu",
      initials: "JW",
      color: "#06b6d4",
      speaking: false,
      muted: true,
    },
    {
      name: "Priya Sharma",
      initials: "PS",
      color: "#f59e0b",
      speaking: false,
      muted: false,
    },
    {
      name: "Tom Baker",
      initials: "TB",
      color: "#10b981",
      speaking: false,
      muted: false,
    },
    {
      name: "Nina Lopez",
      initials: "NL",
      color: "#ec4899",
      speaking: false,
      muted: true,
    },
  ];

  return (
    <section
      style={{
        background: "#070916",
        padding: "6rem 2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              color: "#6366f1",
              letterSpacing: 3,
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Live Interface
          </span>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              color: "#fff",
              margin: "0.75rem 0 0",
              letterSpacing: "-1px",
            }}
          >
            Built for how you work
          </h2>
        </div>

        {/* Main call window */}
        <div
          style={{
            background: "linear-gradient(160deg, #0f1128, #0c0e22)",
            borderRadius: 24,
            overflow: "hidden",
            border: "1px solid rgba(99,102,241,0.2)",
            boxShadow:
              "0 40px 100px rgba(0,0,0,0.6), 0 0 60px rgba(99,102,241,0.08)",
            animation: "borderGlow 4s ease-in-out infinite",
          }}
        >
          {/* Top bar */}
          <div
            style={{
              padding: "14px 20px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#22c55e",
                  boxShadow: "0 0 8px #22c55e",
                }}
              />
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                NexMeet · Weekly Design Sync
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                48:23
              </span>
              <div style={{ display: "flex", gap: 6 }}>
                {["🔒", "📡", "⚡"].map((icon, i) => (
                  <span key={i} style={{ fontSize: 14, opacity: 0.6 }}>
                    {icon}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Grid */}
          <div
            style={{
              padding: 16,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 12,
            }}
          >
            {participants.map((p, i) => (
              <div
                key={p.name}
                style={{
                  borderRadius: 16,
                  overflow: "hidden",
                  position: "relative",
                  aspectRatio: "16/10",
                  background: `linear-gradient(135deg, ${p.color}22, ${p.color}11)`,
                  border: p.speaking
                    ? `2px solid ${p.color}`
                    : "1px solid rgba(255,255,255,0.06)",
                  boxShadow: p.speaking ? `0 0 20px ${p.color}40` : "none",
                  transition: "all 0.3s ease",
                }}
              >
                {/* Simulated video bg */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(circle at 40% 40%, ${p.color}30, transparent 60%)`,
                  }}
                />

                {/* Avatar */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${p.color}, ${p.color}88)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 700,
                      color: "#fff",
                      fontSize: 18,
                      boxShadow: `0 0 20px ${p.color}50`,
                    }}
                  >
                    {p.initials}
                  </div>
                </div>

                {/* Sound wave for speaking */}
                {p.speaking && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 30,
                      left: "50%",
                      transform: "translateX(-50%)",
                      display: "flex",
                      gap: 3,
                      alignItems: "flex-end",
                    }}
                  >
                    {[1, 1.6, 1.2, 1.8, 1, 1.5, 1.1].map((h, j) => (
                      <div
                        key={j}
                        style={{
                          width: 3,
                          height: 16 * h,
                          borderRadius: 2,
                          background: p.color,
                          animation: `waveBar ${0.5 + j * 0.1}s ${j * 0.1}s ease-in-out infinite`,
                          transformOrigin: "bottom",
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Name tag */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 8,
                    left: 8,
                    background: "rgba(0,0,0,0.65)",
                    backdropFilter: "blur(6px)",
                    borderRadius: 8,
                    padding: "3px 8px",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  {p.muted && <span style={{ fontSize: 10 }}>🔇</span>}
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 12,
                      color: "#fff",
                    }}
                  >
                    {p.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div
            style={{
              padding: "16px 20px",
              borderTop: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            {[
              {
                icon: activeMic ? "🎤" : "🔇",
                label: "Mute",
                active: activeMic,
                action: () => setActiveMic(!activeMic),
                color: "#6366f1",
              },
              {
                icon: activeCamera ? "📹" : "🚫",
                label: "Camera",
                active: activeCamera,
                action: () => setActiveCamera(!activeCamera),
                color: "#6366f1",
              },
              {
                icon: "🖥️",
                label: "Share",
                active: false,
                action: () => {},
                color: "#6366f1",
              },
              {
                icon: "✋",
                label: "Hand",
                active: activeHand,
                action: () => setActiveHand(!activeHand),
                color: "#f59e0b",
              },
              {
                icon: "💬",
                label: "Chat",
                active: false,
                action: () => {},
                color: "#6366f1",
              },
              {
                icon: "⋯",
                label: "More",
                active: false,
                action: () => {},
                color: "#6366f1",
              },
            ].map((btn) => (
              <button
                key={btn.label}
                onClick={btn.action}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  background: btn.active
                    ? `${btn.color}30`
                    : "rgba(255,255,255,0.06)",
                  border: btn.active
                    ? `1px solid ${btn.color}60`
                    : "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: "10px 16px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <span style={{ fontSize: 20 }}>{btn.icon}</span>
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 11,
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  {btn.label}
                </span>
              </button>
            ))}
            <button
              style={{
                marginLeft: 20,
                padding: "10px 24px",
                borderRadius: 12,
                background: "linear-gradient(135deg, #ef4444, #dc2626)",
                border: "none",
                color: "#fff",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                boxShadow: "0 4px 20px rgba(239,68,68,0.4)",
              }}
            >
              Leave call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


