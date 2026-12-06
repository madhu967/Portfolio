import React from 'react'

const portfolioTopics = [
  'Full-Stack Development',
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'Java',
  'Data Structures & Algorithms',
  'REST APIs',
  'SQL',
]

function LogoGroup({ hidden = false }) {
  return (
    <div className="logos-group" aria-hidden={hidden ? 'true' : undefined}>
      {portfolioTopics.map((topic) => <span key={topic}>{topic}</span>)}
    </div>
  )
}

export default function ClientLogos() {
  return (
    <>
      <style>{`
        .logos {
          padding: 40px 0;
          border-block: 1px solid var(--line, rgba(0, 0, 0, .12));
          overflow: hidden;
          font-family: 'Space Mono', monospace;
        }

        .logos .lbl {
          margin-bottom: 26px;
          color: var(--muted, #777);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: .15em;
          text-align: center;
          text-transform: uppercase;
        }

        .logos-track {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }

        .logos-group {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          gap: 80px;
          padding-right: 80px;
        }

        .logos-group span {
          color: var(--ink, #171717);
          font-size: 28px;
          font-weight: 700;
          white-space: nowrap;
          opacity: .35;
          transition: opacity .3s;
        }

        .logos-group span:hover {
          opacity: 1;
        }

        @keyframes marquee {
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .logos-track { animation: none; }
          .logos-track [aria-hidden="true"] { display: none; }
        }
      `}</style>
      <section className="logos">
        <div className="lbl">My focus &amp; toolkit</div>
        <div className="logos-track">
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </section>
    </>
  )
}
