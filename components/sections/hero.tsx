"use client"

import { CONFIG } from "@/lib/config"

export function Hero() {
  return (
    <>
      <style>{`
        .hero-wrap {
          background: #f4efec;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }
        .hero-wrap::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 180px;
          opacity: 0.04;
          pointer-events: none;
          z-index: 0;
        }
        .hero-inner {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr;
          flex: 1;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          padding: 0 24px;
        }
        .hero-text-col {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 48px 0 36px;
          order: 2;
        }
        .hero-img-col {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          order: 1;
          padding-top: 40px;
        }
        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 18px;
          animation: heroFadeUp 0.8s ease both;
        }
        .hero-eyebrow-line { width: 28px; height: 1px; background: #946e3d; }
        .hero-eyebrow-text {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: #946e3d;
          font-family: var(--font-sans), sans-serif;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #946e3d;
          color: white;
          padding: 6px 16px;
          border-radius: 100px;
          margin-bottom: 20px;
          animation: heroFadeUp 0.8s 0.1s ease both;
          width: fit-content;
        }
        .hero-badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #edd896;
          animation: pulseDot 2s infinite;
        }
        .hero-badge-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
          text-transform: uppercase;
          font-family: var(--font-sans), sans-serif;
        }
        .hero-title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(2.8rem, 9vw, 5.2rem);
          font-weight: 600;
          line-height: 0.92;
          text-transform: uppercase;
          color: #946e3d;
          margin-bottom: 6px;
          animation: heroFadeUp 0.9s 0.15s ease both;
          letter-spacing: -0.01em;
        }
        .hero-title-rosa { color: #cd7778; }
        .hero-title-sub {
          display: block;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.55rem, 1.5vw, 0.7rem);
          font-weight: 400;
          letter-spacing: 0.38em;
          text-transform: uppercase;
          color: #565455;
          margin-top: 10px;
          opacity: 0.75;
          line-height: 1.4;
        }
        .hero-name {
          display: block;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.5rem, 1.4vw, 0.65rem);
          font-weight: 300;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: #946e3d;
          margin: 16px 0 20px;
          animation: heroFadeUp 0.9s 0.2s ease both;
        }
        .hero-subtitle {
          font-family: var(--font-sans), sans-serif;
          font-size: 0.94rem;
          line-height: 1.75;
          color: #565455;
          max-width: 420px;
          margin-bottom: 32px;
          animation: heroFadeUp 0.9s 0.25s ease both;
        }
        .hero-cta-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          animation: heroFadeUp 0.9s 0.35s ease both;
        }
        .hero-cta-primary {
          display: inline-flex; align-items: center;
          background: #946e3d; color: white;
          padding: 14px 32px; border-radius: 100px;
          font-family: var(--font-sans), sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.22em; text-transform: uppercase;
          text-decoration: none;
          transition: background 0.25s, box-shadow 0.25s;
          box-shadow: 0 6px 24px rgba(148,110,61,0.32);
        }
        .hero-cta-primary:hover {
          background: #7a5a2e;
          box-shadow: 0 8px 32px rgba(148,110,61,0.44);
        }
        .hero-cta-secondary {
          display: inline-flex; align-items: center;
          background: transparent; color: #946e3d;
          padding: 14px 28px; border-radius: 100px;
          font-family: var(--font-sans), sans-serif;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.2em; text-transform: uppercase;
          text-decoration: none;
          border: 1.5px solid rgba(148,110,61,0.4);
          transition: border-color 0.25s, color 0.25s;
        }
        .hero-cta-secondary:hover { border-color: #946e3d; color: #7a5a2e; }
        .hero-photo-wrap { position: relative; width: min(280px, 78vw); }
        .hero-photo-frame {
          position: relative; width: 100%; aspect-ratio: 3/4;
          border-radius: 180px 180px 100px 100px;
          overflow: hidden;
          box-shadow: 12px 20px 60px rgba(148,110,61,0.22), 0 4px 20px rgba(0,0,0,0.1);
          border: 5px solid white;
          animation: heroFadeUp 1s 0.05s ease both;
        }
        .hero-photo-frame img { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; }
        .hero-deco-circle {
          position: absolute; width: 160px; height: 160px;
          border-radius: 50%; border: 1.5px solid rgba(148,110,61,0.2);
          top: -24px; right: -24px; pointer-events: none;
          animation: rotateSlow 22s linear infinite;
        }
        .hero-deco-dot {
          position: absolute; bottom: 16px; left: -14px;
          width: 40px; height: 40px; border-radius: 50%;
          background: #edd896; opacity: 0.65; pointer-events: none;
        }
        .hero-stats {
          display: flex; gap: 24px; margin-top: 36px;
          padding-top: 28px; border-top: 1px solid rgba(148,110,61,0.18);
          animation: heroFadeUp 0.9s 0.4s ease both;
        }
        .hero-stat-num {
          font-family: var(--font-serif), serif;
          font-size: 1.55rem; font-weight: 600; color: #946e3d; line-height: 1;
        }
        .hero-stat-label {
          font-family: var(--font-sans), sans-serif;
          font-size: 9.5px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: #565455; opacity: 0.65; margin-top: 4px;
        }
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.85); }
        }
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (min-width: 1024px) {
          .hero-inner {
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            padding: 0 60px;
          }
          .hero-text-col { order: 1; padding: 80px 0; }
          .hero-img-col { order: 2; align-items: flex-end; padding-top: 60px; justify-content: flex-end; }
          .hero-photo-wrap { width: min(420px, 44vw); }
          .hero-deco-circle { width: 200px; height: 200px; }
        }
      `}</style>

      <section id="hero" className="hero-wrap">
        <div className="hero-inner">
          <div className="hero-text-col">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span className="hero-badge-label">Vagas Abertas</span>
            </div>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-line" />
              <span className="hero-eyebrow-text">Especialista em TEA &amp; TDAH</span>
            </div>
            <h1 className="hero-title">
              Autismo<br />
              <span className="hero-title-rosa">&amp; Nutrição</span>
              <span className="hero-title-sub">Da Teoria à Prática</span>
            </h1>
            <span className="hero-name">Joice L Mazzini · Nutricionista</span>
            <p className="hero-subtitle">
              Atendimento especializado em Autismo, TDAH, seletividade alimentar
              e suplementação individualizada para famílias atípicas.
            </p>
            <div className="hero-cta-row">
              <a href={CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="hero-cta-primary">
                Agendar Consulta
              </a>
              <a href="#sobre" className="hero-cta-secondary">Saiba mais</a>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">13+</div>
                <div className="hero-stat-label">Anos de Exp.</div>
              </div>
              <div>
                <div className="hero-stat-num">500+</div>
                <div className="hero-stat-label">Famílias</div>
              </div>
              <div>
                <div className="hero-stat-num">100%</div>
                <div className="hero-stat-label">Online</div>
              </div>
            </div>
          </div>

          <div className="hero-img-col">
            <div className="hero-photo-wrap">
              <div className="hero-deco-circle" />
              <div className="hero-deco-dot" />
              <div className="hero-photo-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CONFIG.fotoHero}
                  alt={`${CONFIG.nome} — Nutricionista especialista em TEA e TDAH`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
