import { useState, useEffect } from "react";

const SiteFooter = () => {
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContactOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <style>{`
        .site-footer-bar {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 480px;
          z-index: 500;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 22px;
          background: #0d0d0d;
          border-top: 2px solid #f2efe8;
          border-left: 2px solid #f2efe8;
          border-right: 2px solid #f2efe8;
        }
        .site-footer-copy {
          font-family: 'Share Tech Mono', monospace;
          font-size: 7.5px;
          color: #555;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          line-height: 1.6;
        }
        .site-footer-contact {
          font-family: 'Share Tech Mono', monospace;
          font-size: 9px;
          color: #ddd8ce;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          background: none;
          border: none;
          border-bottom: 1px solid #444;
          padding-bottom: 1px;
          transition: color 0.15s, border-color 0.15s;
        }
        .site-footer-contact:hover {
          color: #f2efe8;
          border-color: #f2efe8;
        }
        .sf-contact-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0);
          z-index: 1000;
          display: flex;
          align-items: flex-end;
          pointer-events: none;
          transition: background 0.35s;
        }
        .sf-contact-overlay.open {
          background: rgba(0,0,0,0.88);
          pointer-events: all;
        }
        .sf-contact-sheet {
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
          background: #0d0d0d;
          border: 2px solid #f2efe8;
          border-bottom: none;
          padding: 32px 28px 48px;
          transform: translateY(100%);
          transition: transform 0.4s cubic-bezier(0.23,1,0.32,1);
          position: relative;
        }
        .sf-contact-overlay.open .sf-contact-sheet {
          transform: translateY(0);
        }
        .sf-contact-title {
          font-family: 'Anton', sans-serif;
          font-size: 40px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #f2efe8;
          margin-bottom: 24px;
          line-height: 1;
        }
        .sf-contact-line {
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 15px 0;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .sf-contact-label {
          font-family: 'Share Tech Mono', monospace;
          font-size: 9px;
          color: #555;
          letter-spacing: 3px;
          text-transform: uppercase;
          width: 36px;
          flex-shrink: 0;
        }
        .sf-contact-value {
          font-family: 'Special Elite', serif;
          font-size: 16px;
          color: #f2efe8;
          text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.28);
          padding-bottom: 1px;
          transition: opacity 0.15s;
        }
        .sf-contact-value:hover { opacity: 0.75; }
        .sf-contact-close {
          position: absolute;
          top: 18px;
          right: 20px;
          width: 34px;
          height: 34px;
          background: none;
          border: 1px solid rgba(255,255,255,0.22);
          color: #f2efe8;
          font-family: 'Share Tech Mono', monospace;
          font-size: 13px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.18s;
        }
        .sf-contact-close:hover { background: rgba(255,255,255,0.08); }
      `}</style>

      <div className="site-footer-bar">
        <div className="site-footer-copy">
          © Into the Light Again<br />2024
        </div>
        <button
          className="site-footer-contact"
          onClick={() => setContactOpen(true)}
        >
          Contact
        </button>
      </div>

      <div className={`sf-contact-overlay ${contactOpen ? "open" : ""}`}>
        <div
          style={{ position: "absolute", inset: 0, zIndex: -1 }}
          onClick={() => setContactOpen(false)}
        />
        <div className="sf-contact-sheet">
          <button className="sf-contact-close" onClick={() => setContactOpen(false)}>
            ✕
          </button>
          <div className="sf-contact-title">Contact</div>
          <div className="sf-contact-line">
            <span className="sf-contact-label">INS</span>
            <a
              className="sf-contact-value"
              href="https://www.instagram.com/nature_saves_you"
              target="_blank"
              rel="noopener noreferrer"
            >
              @nature_saves_you
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default SiteFooter;
