import React from 'react'

const services = [
  {
    number: '01',
    title: 'Website Development',
    description: 'Responsive, accessible websites built with React and modern web technologies, designed for a smooth experience across devices.',
    tags: ['React', 'Frontend', 'Responsive'],
  },
  {
    number: '02',
    title: 'Mobile App Development',
    description: 'Intuitive mobile applications that bring useful ideas to life with reliable performance and thoughtful user experiences.',
    tags: ['React Native', 'Mobile UI', 'API Integration'],
  },
  {
    number: '03',
    title: 'AI-Powered Application Development',
    description: 'Practical AI-powered applications that connect intelligent features with dependable APIs and user-focused product design.',
    tags: ['AI Integration', 'MERN Stack', 'REST APIs'],
  },
]

export default function ServicesSection() {
  return (
    <section className="portfolio-services dark" id="services">
      <style>{`
        .portfolio-services {
          padding: 88px clamp(24px, 6vw, 88px) 100px;
          background: #000000;
          color: #ffffff;
          border-radius: 48px 48px 0 0;
          font-family: 'Space Mono', monospace;
        }

        .portfolio-services .services-heading {
          margin: 0 0 36px;
          color: rgba(255, 255, 255, .58);
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: .16em;
          text-transform: uppercase;
        }

        .portfolio-services .services-list {
          border-top: 1px solid rgba(255, 255, 255, .2);
        }

        .portfolio-services .service {
          position: relative;
          display: grid;
          grid-template-columns: 80px 1.4fr 1.6fr 60px;
          align-items: center;
          gap: 30px;
          padding: 40px 10px;
          border-bottom: 1px solid rgba(255, 255, 255, .2);
          cursor: pointer;
          transition: padding .6s cubic-bezier(.16, 1, .3, 1);
        }

        .portfolio-services .service::before {
          position: absolute;
          inset: 0;
          z-index: 0;
          border-radius: 20px;
          background: #ffffff;
          content: '';
          transform: scaleY(0);
          transform-origin: bottom;
          transition: transform .6s cubic-bezier(.16, 1, .3, 1);
        }

        .portfolio-services .service > * {
          position: relative;
          z-index: 1;
          transition: color .5s;
        }

        .portfolio-services .service:hover::before {
          transform: scaleY(1);
        }

        .portfolio-services .service:hover > * {
          color: #000000;
        }

        .portfolio-services .service:hover {
          padding-inline: 30px;
        }

        .portfolio-services .service .no {
          font-family: 'Space Mono', monospace;
          font-size: 26px;
          opacity: .5;
        }

        .portfolio-services .service h3 {
          margin: 0;
          font-family: 'Space Mono', monospace;
          font-size: clamp(20px, 2.8vw, 36px);
          font-weight: 700;
          line-height: 1.2;
        }

        .portfolio-services .service p {
          margin: 0;
          color: rgba(255, 255, 255, .72);
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          line-height: 1.7;
        }

        .portfolio-services .service:hover p {
          color: #222222;
        }

        .portfolio-services .desc-wrap {
          min-width: 0;
        }

        .portfolio-services .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 14px;
        }

        .portfolio-services .tags span {
          padding: 4px 12px;
          border: 1px solid currentColor;
          border-radius: 99px;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          opacity: .7;
        }

        .portfolio-services .service .go {
          display: grid;
          width: 54px;
          height: 54px;
          place-items: center;
          border: 1px solid rgba(255, 255, 255, .35);
          border-radius: 50%;
          color: #ffffff;
          text-decoration: none;
          font-size: 20px;
          transition: .6s cubic-bezier(.16, 1, .3, 1);
        }

        .portfolio-services .service:hover .go,
        .portfolio-services .service .go:focus-visible {
          border-color: #ea580c;
          background: #ea580c;
          color: #ffffff;
          transform: rotate(-45deg);
        }

        .portfolio-services .service .go:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 4px;
        }

        @media (max-width: 1080px) {
          .portfolio-services .service {
            grid-template-columns: 50px 1fr 50px;
          }

          .portfolio-services .service .desc-wrap {
            grid-column: 2;
            grid-row: 2;
          }

          .portfolio-services .service .go {
            grid-column: 3;
            grid-row: 1 / span 2;
          }
        }

        @media (max-width: 760px) {
          .portfolio-services {
            padding: 68px 24px 76px;
            border-radius: 32px 32px 0 0;
          }

          .portfolio-services .service {
            grid-template-columns: 38px minmax(0, 1fr) 42px;
            align-items: start;
            gap: 16px;
            padding: 28px 0;
          }

          .portfolio-services .service:hover {
            padding-inline: 14px;
          }

          .portfolio-services .service .no {
            font-size: 20px;
          }

          .portfolio-services .service h3 {
            font-size: clamp(17px, 5vw, 24px);
            overflow-wrap: anywhere;
          }

          .portfolio-services .service .desc-wrap {
            grid-column: 2 / 4;
            grid-row: 2;
          }

          .portfolio-services .service .go {
            width: 42px;
            height: 42px;
            grid-column: 3;
            grid-row: 1;
            justify-self: end;
          }
        }
      `}</style>

      <h2 className="services-heading">Services</h2>
      <div className="services-list">
        {services.map((service) => (
          <article className="service" key={service.number}>
            <span className="no">{service.number}</span>
            <h3>{service.title}</h3>
            <div className="desc-wrap">
              <p>{service.description}</p>
              <div className="tags">
                {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
            <a className="go" href="#contact" aria-label={`Contact me about ${service.title}`}>
              <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
