import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  const { isAuthenticated, handleLogout } = useContext(AuthContext);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 2rem",
      background: scrolled ? "rgba(5,7,20,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(99,102,241,0.2)" : "none",
      transition: "all 0.4s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "72px"
    }}>

      {/* LOGO */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, #6366f1, #a855f7)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18
        }}>⬡</div>
        <span style={{ color: "#fff", fontWeight: 800 }}>NexMeet</span>
      </div>

      {/* RIGHT SIDE */}
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>

        {/* NAV LINKS */}
        {["Features", "Pricing", "Enterprise", "Blog"].map(item => (
          <a key={item} href="#" style={{
            color: "rgba(255,255,255,0.65)",
            textDecoration: "none"
          }}>{item}</a>
        ))}

        {/* 🔥 AUTH BUTTONS */}
        {!isAuthenticated ? (
          <>
            <Link to="/auth" style={{
              padding: "8px 20px",
              borderRadius: 8,
              border: "1px solid rgba(99,102,241,0.5)",
              color: "#a5b4fc",
              textDecoration: "none"
            }}>
              Sign in
            </Link>

            <button style={{
              padding: "8px 20px",
              borderRadius: 8,
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              border: "none",
              color: "#fff"
            }}>
              Get started free
            </button>
          </>
        ) : (
          <button
            onClick={handleLogout}
            style={{
              padding: "8px 20px",
              borderRadius: 8,
              background: "#ef4444",
              border: "none",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}