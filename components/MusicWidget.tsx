import { useAudio } from "@/contexts/AudioContext";

const MusicWidget = () => {
  const { musicPlaying, toggleMusic } = useAudio();

  return (
    <>
      <style>{`
        .wm-music-widget {
          position: fixed;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          margin-left: calc(-240px);
          z-index: 500;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        @media (max-width: 480px) {
          .wm-music-widget {
            left: 0;
            margin-left: 0;
            transform: none;
          }
        }
        .wm-music-btn {
          position: relative;
          background: #0d0d0d;
          border: 2px solid #f2efe8;
          border-top: none;
          border-left: none;
          cursor: pointer;
          padding: 0;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          width: 72px;
          overflow: hidden;
          transition: border-color 0.2s;
        }
        .wm-music-btn:hover { border-color: #cc0000; }
        .wm-music-btn.playing { border-color: #cc0000; }
        .wm-music-label {
          font-family: 'Share Tech Mono', monospace;
          font-size: 7px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #444;
          padding: 5px 8px 2px;
          display: block;
          transition: color 0.2s;
          position: relative; z-index: 1;
        }
        .wm-music-btn:hover .wm-music-label { color: #666; }
        .wm-music-toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 3px 8px 7px;
          gap: 6px;
          position: relative; z-index: 1;
        }
        .wm-music-state {
          font-family: 'Anton', sans-serif;
          font-size: 18px;
          font-weight: 900;
          letter-spacing: 0.5px;
          line-height: 1;
          transition: color 0.15s;
        }
        .wm-music-state.on { color: #cc0000; text-shadow: 0 0 8px rgba(204,0,0,0.5); }
        .wm-music-state.off { color: #333; }
        .wm-toggle-pill {
          width: 22px;
          height: 11px;
          border: 1px solid #333;
          border-radius: 0;
          position: relative;
          transition: border-color 0.2s;
          flex-shrink: 0;
        }
        .wm-music-btn.playing .wm-toggle-pill { border-color: #cc0000; }
        .wm-toggle-knob {
          position: absolute;
          top: 1px;
          left: 1px;
          width: 7px;
          height: 7px;
          background: #333;
          transition: transform 0.2s cubic-bezier(0.22,1,0.36,1), background 0.2s;
        }
        .wm-music-btn.playing .wm-toggle-knob {
          transform: translateX(10px);
          background: #cc0000;
          box-shadow: 0 0 6px rgba(204,0,0,0.7);
        }
        .wm-soundwave {
          display: none;
          align-items: flex-end;
          gap: 1.5px;
          height: 10px;
          padding: 0 8px 6px;
          position: relative; z-index: 1;
        }
        .wm-music-btn.playing .wm-soundwave { display: flex; }
        .wm-bar {
          width: 2px;
          background: #cc0000;
          animation: wm-bar-bounce 0.8s ease-in-out infinite;
        }
        .wm-bar:nth-child(1) { height: 3px;  animation-delay: 0s;    animation-duration: 0.65s; }
        .wm-bar:nth-child(2) { height: 8px;  animation-delay: 0.1s;  animation-duration: 0.9s;  }
        .wm-bar:nth-child(3) { height: 5px;  animation-delay: 0.18s; animation-duration: 0.72s; }
        .wm-bar:nth-child(4) { height: 10px; animation-delay: 0.05s; animation-duration: 0.82s; }
        .wm-bar:nth-child(5) { height: 3px;  animation-delay: 0.22s; animation-duration: 0.6s;  }
        .wm-bar:nth-child(6) { height: 7px;  animation-delay: 0.12s; animation-duration: 0.78s; }
        @keyframes wm-bar-bounce {
          0%, 100% { transform: scaleY(0.25); }
          50%       { transform: scaleY(1); }
        }
        .wm-music-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.06;
          pointer-events: none;
          z-index: 0;
        }
      `}</style>
      <div className="wm-music-widget">
        <button
          className={`wm-music-btn ${musicPlaying ? "playing" : ""}`}
          onClick={toggleMusic}
          title="Toggle ambient sound"
        >
          <span className="wm-music-label">SOUND</span>
          <div className="wm-music-toggle-row">
            <span className={`wm-music-state ${musicPlaying ? "on" : "off"}`}>
              {musicPlaying ? "ON" : "OFF"}
            </span>
            <div className="wm-toggle-pill">
              <div className="wm-toggle-knob" />
            </div>
          </div>
          <div className="wm-soundwave">
            <div className="wm-bar" />
            <div className="wm-bar" />
            <div className="wm-bar" />
            <div className="wm-bar" />
            <div className="wm-bar" />
            <div className="wm-bar" />
          </div>
        </button>
      </div>
    </>
  );
};

export default MusicWidget;
