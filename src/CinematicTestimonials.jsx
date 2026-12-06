import React, { useEffect, useRef, useState } from 'react'

const certificates = [
  {
    name: 'IISPPPR Internship',
    role: 'Frontend Developer Domain',
    company: 'IISPPR',
    description:
      'Successfully completed the internship program at the International Institute of SDGs and Public Policy Research, contributing with dedication and hard work.',
    image: '/certificates/cert1.png',
  },
  {
    name: 'Full Stack Web Application Development with Node.js',
    role: 'Specialization Course',
    company: 'Vishnu Institute of Technology',
    description:
      "Awarded for successfully completing the Specialization Course 'Full Stack Web Application Development with Node.js' during November 2025.",
    image: '/certificates/cert2.png',
  },
  {
    name: 'NPTEL Python',
    role: 'The Joy of Computing',
    company: 'IIT Madras',
    description:
      "Elite certification awarded for successfully completing the 12-week course 'The Joy of Computing Using Python' with a consolidated score of 77%.",
    image: '/certificates/cert3.png',
  },
]

export default function CinematicTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(null)

  const showSlide = (index) => {
    setActiveIndex((index + certificates.length) % certificates.length)
  }

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return

    const distance = touchStartX.current - event.changedTouches[0].clientX
    if (distance > 50) showSlide(activeIndex + 1)
    if (distance < -50) showSlide(activeIndex - 1)
    touchStartX.current = null
  }

  useEffect(() => {
    if (isPaused) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % certificates.length)
    }, 6000)

    return () => window.clearInterval(timer)
  }, [activeIndex, isPaused])

  return (
    <section
      className="ct-section"
      aria-label="Professional Certificates"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <style>{`
        .ct-section {
          box-sizing: border-box;
          margin: 0 24px;
          padding: 72px clamp(24px, 6vw, 88px);
          border-radius: 48px;
          background: #f3efe7;
          color: #181e4b;
          font-family: 'Space Mono', monospace;
        }

        .ct-inner {
          width: min(1200px, 100%);
          margin: 0 auto;
        }

        .ct-heading {
          margin-bottom: 48px;
        }

        .ct-sec-tag {
          margin-bottom: 14px;
          color: #5e6282;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        .ct-sec-tag span {
          margin-right: 10px;
          color: #ea580c;
        }

        .ct-title {
          margin: 0;
          color: #181e4b;
          font-family: 'Playfair', serif;
          font-size: clamp(1.75rem, 3vw, 2.5rem);
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: -.02em;
        }

        .ct-slider {
          position: relative;
          overflow: hidden;
        }

        .ct-track {
          display: flex;
          transition: transform .9s cubic-bezier(.16, 1, .3, 1);
        }

        .ct-slide {
          display: grid;
          min-width: 100%;
          grid-template-columns: minmax(0, 1fr) minmax(0, 2.2fr);
          align-items: center;
          gap: 60px;
        }

        .ct-certificate {
          display: block;
          width: 100%;
          max-width: 360px;
          max-height: 380px;
          margin: 0 auto;
          border-radius: 12px;
          object-fit: contain;
          box-shadow: 0 18px 36px rgba(24, 30, 75, .12);
        }

        .ct-copy {
          min-width: 0;
        }

        .ct-copy h3 {
          margin: 0 0 8px;
          color: #181e4b;
          font-family: 'Space Mono', monospace;
          font-size: clamp(17px, 1.8vw, 24px);
          font-weight: 700;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .ct-who {
          margin: 0;
          color: #5e6282;
          font-size: 12px;
          line-height: 1.6;
        }

        .ct-description {
          max-width: 680px;
          margin: 20px 0 0;
          color: #181e4b;
          font-family: 'Space Mono', monospace;
          font-size: clamp(13px, 1.3vw, 16px);
          line-height: 1.8;
        }

        .ct-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 60px;
          padding-top: 30px;
          border-top: 1px solid rgba(24, 30, 75, .16);
        }

        .ct-dots {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ct-dots button {
          width: 34px;
          height: 4px;
          padding: 0;
          border: 0;
          border-radius: 4px;
          background: rgba(24, 30, 75, .2);
          cursor: pointer;
          transition: width .4s, background .4s;
        }

        .ct-dots button[aria-current="true"] {
          width: 60px;
          background: #181e4b;
        }

        .ct-arrows {
          display: flex;
          gap: 10px;
        }

        .ct-arrows button {
          display: grid;
          width: 56px;
          height: 56px;
          place-items: center;
          border: 1px solid #181e4b;
          border-radius: 50%;
          background: transparent;
          color: #181e4b;
          font-family: 'Space Mono', monospace;
          font-size: 18px;
          cursor: pointer;
          transition: background .3s, color .3s;
        }

        .ct-arrows button:hover,
        .ct-arrows button:focus-visible {
          background: #181e4b;
          color: #f3efe7;
        }

        .ct-arrows button:focus-visible,
        .ct-dots button:focus-visible {
          outline: 2px solid #ea580c;
          outline-offset: 4px;
        }

        @media (max-width: 1080px) {
          .ct-slide {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .ct-certificate {
            max-width: min(100%, 440px);
            max-height: 320px;
          }

          .ct-description {
            margin-top: 22px;
          }
        }

        @media (max-width: 760px) {
          .ct-section {
            margin: 0 12px;
            padding: 48px 24px;
            border-radius: 32px;
          }

          .ct-heading {
            margin-bottom: 32px;
          }

          .ct-slide {
            gap: 24px;
          }

          .ct-certificate {
            max-height: 250px;
          }

          .ct-description {
            margin-top: 16px;
            font-size: 13px;
          }

          .ct-nav {
            margin-top: 36px;
            padding-top: 22px;
          }

          .ct-arrows button {
            width: 48px;
            height: 48px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ct-track {
            transition: none;
          }
        }
      `}</style>

      <div className="ct-inner">
        <header className="ct-heading">
          <div className="ct-sec-tag"><span>06</span>Certificates</div>
          <h2
            className="ct-title"
            style={{ fontSize: '44px', lineHeight: 1.2 }}
          >
            Professional <em>Certificates</em>
          </h2>
        </header>

        <div
          className="ct-slider"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="ct-track"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            aria-live="polite"
          >
            {certificates.map((certificate) => (
              <article className="ct-slide" key={certificate.id || certificate.name}>
                <img
                  className="ct-certificate"
                  src={certificate.image}
                  alt={`${certificate.name} certificate`}
                />
                <div className="ct-copy">
                  <h3>{certificate.name}</h3>
                  <p className="ct-who">
                    {certificate.role} · {certificate.company}
                  </p>
                  <p className="ct-description">{certificate.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ct-nav">
            <div className="ct-dots" role="group" aria-label="Choose a certificate">
              {certificates.map((certificate, index) => (
                <button
                  key={certificate.name}
                  type="button"
                  aria-label={`Show certificate ${index + 1}: ${certificate.name}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  onClick={() => showSlide(index)}
                />
              ))}
            </div>
            <div className="ct-arrows">
              <button
                type="button"
                aria-label="Previous certificate"
                onClick={() => showSlide(activeIndex - 1)}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next certificate"
                onClick={() => showSlide(activeIndex + 1)}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
