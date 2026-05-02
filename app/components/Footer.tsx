"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-subtle)",
        padding: "2.5rem clamp(1.5rem, 4vw, 3rem)",
      }}
    >
      <div
        className="section-container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        {/* Logo + Copyright */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <Image
            src="/logo-nobg.png"
            alt="plut0x"
            width={90}
            height={24}
            style={{ filter: "invert(1)", height: "22px", width: "auto" }}
          />
          <span
            style={{
              fontSize: "0.8rem",
              color: "var(--text-muted)",
            }}
          >
            &copy; {new Date().getFullYear()} plut0x. All rights reserved.
          </span>
        </div>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          {/* Solana badge */}
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontSize: "0.75rem",
              fontWeight: 500,
              color: "var(--text-muted)",
              padding: "0.3rem 0.7rem",
              borderRadius: "100px",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1" opacity="0.4" />
              <circle cx="6" cy="6" r="2" fill="currentColor" opacity="0.3" />
            </svg>
            Built on Solana
          </span>

          {/* Twitter/X */}
          <a
            href="https://x.com/plut0xtrade"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "var(--text-muted)",
              transition: "color 0.3s ease",
              display: "flex",
              alignItems: "center",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
