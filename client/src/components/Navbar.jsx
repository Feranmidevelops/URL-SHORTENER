import React, { useState } from "react";

export default function Navbar({ brand = "URL Shortener" }) {
    const [open, setOpen] = useState(false);

    const styles = {
        nav: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            padding: "8px 16px",
            borderBottom: "1px solid #e5e7eb",
            background: "#fff",
            position: "sticky",
            top: 0,
            zIndex: 20,
        },
        brand: { display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#111827", fontWeight: 600 },
        brandMark: { width: 32, height: 32, borderRadius: 6, background: "#2563eb", display: "inline-block" },
        links: {
            display: "flex",
            gap: 12,
            alignItems: "center",
        },
        link: { color: "#374151", textDecoration: "none", padding: "6px 8px", borderRadius: 6 },
        cta: {
            background: "#2563eb",
            color: "#fff",
            padding: "6px 12px",
            borderRadius: 6,
            textDecoration: "none",
        },
        menuButton: {
            background: "transparent",
            border: "none",
            padding: 8,
            cursor: "pointer",
        },
        mobileMenu: {
            display: open ? "block" : "none",
            padding: "8px 16px",
            borderTop: "1px solid #e5e7eb",
            background: "#fff",
        },
    };

    return (
        <>
            <nav style={styles.nav} aria-label="Primary navigation">
                <a href="/" style={styles.brand}>
                    <span style={styles.brandMark} aria-hidden="true" />
                    <span>{brand}</span>
                </a>

                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ display: "none", gap: 12 }} className="desktop-links" aria-hidden>
                        {/* kept for future desktop-only styling */}
                    </div>

                    <div style={styles.links} className="links-desktop" aria-hidden>
                        <a href="/features" style={styles.link}>
                            Features
                        </a>
                        <a href="/pricing" style={styles.link}>
                            Pricing
                        </a>
                        <a href="/dashboard" style={styles.link}>
                            Dashboard
                        </a>
                        <a href="/create" style={styles.cta}>
                            Shorten
                        </a>
                    </div>

                    <button
                        onClick={() => setOpen((s) => !s)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        style={styles.menuButton}
                        title="Toggle menu"
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            {open ? (
                                <path d="M18 6L6 18M6 6l12 12" />
                            ) : (
                                <path d="M3 12h18M3 6h18M3 18h18" />
                            )}
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Simple mobile menu: visible when toggle is on */}
            <div id="mobile-menu" style={styles.mobileMenu} aria-hidden={!open}>
                <a href="/features" style={{ ...styles.link, display: "block" }}>
                    Features
                </a>
                <a href="/pricing" style={{ ...styles.link, display: "block" }}>
                    Pricing
                </a>
                <a href="/dashboard" style={{ ...styles.link, display: "block" }}>
                    Dashboard
                </a>
                <a href="/create" style={{ ...styles.cta, display: "block", marginTop: 8 }}>
                    Shorten
                </a>
            </div>
        </>
    );
}