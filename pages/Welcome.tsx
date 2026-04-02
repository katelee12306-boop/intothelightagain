import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import MusicWidget from "@/components/MusicWidget";
import SiteFooter from "@/components/SiteFooter";
import welcome1 from "@/assets/welcome-1.png";
import welcome2 from "@/assets/welcome-2.png";
import welcome3 from "@/assets/welcome-3.png";

const Welcome = () => {
  const [typedTitle, setTypedTitle] = useState("");
  const [typedSub, setTypedSub] = useState("");
  const fullTitle = "INTO THE LIGHT AGAIN";
  const fullSub = "Black Metal World Map & Living Archive";

  // Typewriter for main title, then subtitle
  useEffect(() => {
    let i = 0;
    const titleInterval = setInterval(() => {
      setTypedTitle(fullTitle.slice(0, i + 1));
      i++;
      if (i >= fullTitle.length) {
        clearInterval(titleInterval);
        // Start subtitle typewriter
        let j = 0;
        const subInterval = setInterval(() => {
          setTypedSub(fullSub.slice(0, j + 1));
          j++;
          if (j >= fullSub.length) clearInterval(subInterval);
        }, 45);
      }
    }, 65);
    return () => clearInterval(titleInterval);
  }, []);

  // Split typed title into lines
  const titleLines = ["INTO THE", "LIGHT", "AGAIN"];
  let charCount = 0;
  const renderedLines = titleLines.map((line) => {
    const start = charCount;
    // account for space between words in full title
    const fullLineEnd = fullTitle.indexOf(line) + line.length;
    const visiblePart = typedTitle.slice(fullTitle.indexOf(line), fullLineEnd);
    charCount = fullLineEnd;
    return visiblePart;
  });

  return (
    <>
      <style>{`
        .welcome-page {
          --black: #0d0d0d;
          --white: #f2efe8;
          --off-white: #ddd8ce;
          --crimson: #cc0000;
          --font-display: 'Anton', sans-serif;
          --font-body: 'Special Elite', serif;
          --font-mono: 'Share Tech Mono', monospace;
          width: 100%;
          min-height: 100vh;
          background: var(--black);
          color: var(--white);
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
          position: relative;
          padding-bottom: 50px;
        }
        .welcome-page::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.065;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: multiply;
        }
        .welcome-inner {
          max-width: min(900px, 100%);
          margin: 0 auto;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          border-left: 2px solid var(--white);
          border-right: 2px solid var(--white);
        }
        @media (min-width: 700px) {
          .wm-image-grid {
            grid-template-rows: 1fr 1fr;
            min-height: 520px;
          }
          .wm-img-main { min-height: 520px; }
          .wm-masthead-title-wrap { padding: 22px 32px 0; }
          .wm-lower-headline { padding: 22px 32px 22px; }
          .wm-lower-body { padding: 18px 32px 26px; }
          .wm-enter-section { padding: 28px 32px; }
          .wm-masthead-sub { padding: 16px 32px 22px; }
        }

        .wm-masthead {
          padding-top: 44px;
          border-bottom: 2px solid var(--white);
          animation: wm-fade-down 0.8s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes wm-fade-down {
          from { opacity: 0; transform: translateY(-14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .wm-masthead-title-wrap {
          padding: 18px 22px 0;
          width: 100%;
          box-sizing: border-box;
          position: relative;
        }

        .wm-title-typewriter {
          font-family: 'Anton', sans-serif;
          font-weight: 900;
          text-transform: uppercase;
          color: var(--white);
          line-height: 1.0;
          padding: 0;
          margin: 0;
          width: 100%;
        }
        .wm-title-line {
          display: block;
          font-size: clamp(56px, 18vw, 88px);
          letter-spacing: -0.02em;
          white-space: nowrap;
          overflow: visible;
          min-height: 1.05em;
          width: 100%;
          /* stretch to fill just like the SVG textLength="100%" below */
          transform-origin: left center;
        }
        .wm-title-stretch {
          display: block;
          width: 100%;
          font-family: 'Anton', sans-serif;
          font-weight: 900;
          text-transform: uppercase;
          font-size: clamp(56px, 18vw, 88px);
          line-height: 1.0;
          /* force full-width like SVG lengthAdjust */
          letter-spacing: normal;
          word-spacing: normal;
          white-space: nowrap;
        }
        .wm-typewriter-cursor {
          display: inline-block;
          width: 2px;
          height: 0.85em;
          background: var(--crimson);
          margin-left: 2px;
          animation: wm-blink 0.7s step-end infinite;
          vertical-align: text-bottom;
        }
        @keyframes wm-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .wm-masthead-sub {
          font-family: var(--font-body);
          font-size: 11.5px;
          line-height: 1.7;
          color: var(--off-white);
          text-align: center;
          padding: 13px 22px 18px;
          letter-spacing: 0.3px;
          min-height: 2.4em;
        }

        .wm-clickable {
          transition: transform 0.15s cubic-bezier(0.22,1,0.36,1);
          cursor: pointer;
        }
        .wm-clickable:active {
          transform: scale(1.04);
        }

        .wm-image-grid {
          display: grid;
          grid-template-columns: 3fr 2fr;
          grid-template-rows: 1fr 1fr;
          border-bottom: 2px solid var(--white);
          animation: wm-fade-up 0.9s 0.25s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes wm-fade-up {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .wm-img-main {
          grid-row: 1 / 3;
          border-right: 2px solid var(--white);
          position: relative; overflow: hidden; min-height: 300px;
        }
        .wm-img-top-right {
          grid-column: 2; grid-row: 1;
          border-bottom: 2px solid var(--white);
          position: relative; overflow: hidden;
        }
        .wm-img-bot-right {
          grid-column: 2; grid-row: 2;
          position: relative; overflow: hidden;
        }
        .wm-img-main img, .wm-img-top-right img, .wm-img-bot-right img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: center top;
          display: block; filter: contrast(1.08) brightness(0.96);
          animation: wm-tv-flicker 0.15s infinite;
        }
        @keyframes wm-tv-flicker {
          0% { opacity: 1; transform: translate(0, 0); }
          10% { opacity: 0.97; transform: translate(-0.5px, 0.5px); }
          20% { opacity: 1; transform: translate(0.5px, 0); }
          30% { opacity: 0.98; transform: translate(0, -0.5px); }
          50% { opacity: 1; transform: translate(0, 0); }
          70% { opacity: 0.97; transform: translate(-0.3px, 0.3px); }
          100% { opacity: 1; transform: translate(0, 0); }
        }
        .wm-img-main::after, .wm-img-top-right::after, .wm-img-bot-right::after {
          content: '';
          position: absolute; inset: 0;
          background: repeating-linear-gradient(
            0deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 2px,
            rgba(0,0,0,0.09) 2px, rgba(0,0,0,0.09) 3px
          );
          pointer-events: none; z-index: 3;
        }
        .wm-img-main::before, .wm-img-top-right::before, .wm-img-bot-right::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(transparent 50%, rgba(0,0,0,0.04) 50%);
          background-size: 100% 4px;
          pointer-events: none; z-index: 4;
          animation: wm-scanline-scroll 8s linear infinite;
        }
        @keyframes wm-scanline-scroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(4px); }
        }

        .wm-lower-headline {
          padding: 18px 22px 18px;
          border-bottom: 2px solid var(--white);
          animation: wm-fade-up 0.9s 0.38s cubic-bezier(0.22,1,0.36,1) both;
        }
        .wm-headline-svg { display: block; width: 100%; }

        .wm-lower-body {
          font-family: var(--font-body);
          font-size: 11.5px;
          line-height: 1.75;
          color: var(--off-white);
          text-align: center;
          padding: 14px 22px 20px;
          border-bottom: 2px solid var(--white);
          font-style: italic;
          letter-spacing: 0.3px;
          animation: wm-fade-up 0.9s 0.48s cubic-bezier(0.22,1,0.36,1) both;
        }

        .wm-enter-section {
          padding: 22px;
          border-bottom: 2px solid var(--white);
          display: flex; align-items: center; justify-content: center;
          animation: wm-fade-up 0.9s 0.58s cubic-bezier(0.22,1,0.36,1) both;
        }
        .wm-enter-btn-wrap {
          width: 100%;
          position: relative;
          cursor: pointer;
          display: block;
          text-decoration: none;
        }
        .wm-enter-svg { display: block; width: 100%; }
        .wm-enter-underline {
          display: block;
          width: 100%;
          height: 2.5px;
          background: var(--crimson);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.28s cubic-bezier(0.22,1,0.36,1);
          margin-top: 2px;
        }
        .wm-enter-btn-wrap:hover .wm-enter-underline,
        .wm-enter-btn-wrap:active .wm-enter-underline {
          transform: scaleX(1);
        }
      `}</style>

      <div className="welcome-page">
        <MusicWidget />
        <Navbar />

        <div className="welcome-inner">
          {/* MASTHEAD */}
          <header className="wm-masthead">
            <div className="wm-masthead-title-wrap">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 150"
                preserveAspectRatio="none"
                width="100%"
                style={{ display: "block" }}
              >
                <text x="0" y="48" fontFamily="Anton,sans-serif" fontWeight="900"
                  fontSize="50" fill="#f2efe8"
                  textLength="100%" lengthAdjust="spacingAndGlyphs">
                  {renderedLines[0] || "\u00A0"}
                </text>
                <text x="0" y="98" fontFamily="Anton,sans-serif" fontWeight="900"
                  fontSize="50" fill="#f2efe8"
                  textLength="100%" lengthAdjust="spacingAndGlyphs">
                  {renderedLines[1] || "\u00A0"}
                </text>
                <text x="0" y="148" fontFamily="Anton,sans-serif" fontWeight="900"
                  fontSize="50" fill="#f2efe8"
                  textLength="100%" lengthAdjust="spacingAndGlyphs">
                  {renderedLines[2] || "\u00A0"}
                </text>
              </svg>
              {typedTitle.length < fullTitle.length && (
                <span className="wm-typewriter-cursor" style={{ position: "absolute", bottom: 8, right: 22 }} />
              )}
            </div>
            <p className="wm-masthead-sub">
              {typedSub}
              {typedSub.length < fullSub.length && typedTitle.length >= fullTitle.length && (
                <span className="wm-typewriter-cursor" />
              )}
            </p>
          </header>

          {/* IMAGE GRID */}
          <section className="wm-image-grid">
            <div className="wm-img-main">
              <img src={welcome1} alt="Black metal imagery" />
            </div>
            <div className="wm-img-top-right">
              <img src={welcome2} alt="Dark portrait" />
            </div>
            <div className="wm-img-bot-right">
              <img src={welcome3} alt="Mountain horns" />
            </div>
          </section>

          {/* LOWER HEADLINE */}
          <section className="wm-lower-headline">
            <svg
              className="wm-headline-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              width="100%"
            >
              <text x="0" y="42" fontFamily="Anton,sans-serif" fontWeight="900"
                fontSize="44" fill="#f2efe8"
                textLength="100%" lengthAdjust="spacingAndGlyphs">BLACK METAL</text>
              <text x="0" y="92" fontFamily="Anton,sans-serif" fontWeight="900"
                fontSize="52" fill="#f2efe8"
                textLength="100%" lengthAdjust="spacingAndGlyphs">BLOG</text>
            </svg>
          </section>

          {/* LOWER BODY */}
          <p className="wm-lower-body wm-clickable">
            Black metal rises from frozen, unforgiving lands.<br />
            We contemplate, we revere all of this —<br />
            a celebration of life's darkest passages,<br />
            for only where darkness exists<br />
            does light hold any meaning.
          </p>

          {/* DEAD NOW → /blog */}
          <div className="wm-enter-section">
            <Link to="/blog" className="wm-enter-btn-wrap">
              <svg
                className="wm-enter-svg"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 68"
                preserveAspectRatio="none"
                width="100%"
              >
                <text x="0" y="60" fontFamily="Anton,sans-serif" fontWeight="900"
                  fontSize="62" fill="#cc0000"
                  textLength="100%" lengthAdjust="spacingAndGlyphs">DEAD NOW</text>
              </svg>
              <span className="wm-enter-underline" />
            </Link>
          </div>
        </div>

        <SiteFooter />
      </div>
    </>
  );
};

export default Welcome;
