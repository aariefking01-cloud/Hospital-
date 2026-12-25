import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Plus, Quote, Stethoscope } from 'lucide-react';

const doctorBackdropImage =
  'https://images.pexels.com/photos/13105349/pexels-photo-13105349.jpeg?auto=compress&cs=tinysrgb&w=1400';

const easeOut = [0.22, 1, 0.36, 1] as const;

export function DoctorSection({ onEnquire }: { onEnquire: () => void }) {
  const prefersReducedMotion = useReducedMotion();

  const slideUp = (delay = 0) => ({
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.72, delay, ease: easeOut },
    },
  });

  const slideSide = (direction: 'left' | 'right', delay = 0) => ({
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, x: direction === 'left' ? -28 : 28 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.78, delay, ease: easeOut },
    },
  });

  return (
    <section className="doctor-showcase dark-section" id="doctor">
      {/* Subtle desaturated stethoscope backdrop blended cleanly into navy */}
      <div className="doctor-showcase-bg" aria-hidden="true">
        <img
          src={doctorBackdropImage}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="doctor-showcase-photo"
        />
        <div className="doctor-showcase-scrim" />
        {/* Delicate translucent geometric medical cross accents (top-left) */}
        <svg
          className="doctor-cross-motif"
          viewBox="0 0 280 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M196 34h26v28h28v26h-28v28h-26V88h-28V62h28V34Z"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.5"
          />
          <polygon
            points="66,10 116,39 116,97 66,126 16,97 16,39"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1.2"
          />
          <polygon
            points="146,84 196,113 196,171 146,200 96,171 96,113"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="container doctor-showcase-grid">
        {/* Left Column: Heading & Quote */}
        <motion.div
          className="doctor-col-intro"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={slideSide('left', 0.04)}
        >
          <span className="doctor-eyebrow">The doctor</span>

          <h2 className="doctor-heading">
            Experience
            <br />
            that listens.
          </h2>

          <p className="doctor-subtitle">
            A steady presence for families, with a commitment to thoughtful pediatric care.
          </p>

          <motion.blockquote
            className="doctor-quote-block"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={slideUp(0.18)}
          >
            <Quote size={20} className="doctor-quote-icon" aria-hidden="true" />
            <p>“A child’s comfort is the beginning of good care.”</p>
          </motion.blockquote>
        </motion.div>

        {/* Center Column: Metallic Gold 30 Years of Care */}
        <motion.div
          className="doctor-col-metric"
          initial={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 18 }
          }
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.82, delay: 0.14, ease: easeOut }}
        >
          <div className="doctor-metric-visual" aria-label="30 years of care">
            <svg
              className="doctor-30-svg"
              viewBox="0 0 280 190"
              role="img"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="suryaGoldText" x1="12%" y1="6%" x2="88%" y2="94%">
                  <stop offset="0%" stopColor="#F5DCAC" />
                  <stop offset="32%" stopColor="#E5B97C" />
                  <stop offset="68%" stopColor="#C49A6C" />
                  <stop offset="100%" stopColor="#9B6E3F" />
                </linearGradient>
                <linearGradient id="suryaGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(245,220,172,0)" />
                  <stop offset="28%" stopColor="rgba(245,220,172,0.85)" />
                  <stop offset="60%" stopColor="rgba(196,154,108,0.45)" />
                  <stop offset="100%" stopColor="rgba(196,154,108,0.05)" />
                </linearGradient>
                <radialGradient id="suryaGoldGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(245,220,172,0.22)" />
                  <stop offset="100%" stopColor="rgba(245,220,172,0)" />
                </radialGradient>
                <filter id="softGoldShadow" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow
                    dx="0"
                    dy="6"
                    stdDeviation="10"
                    floodColor="#C49A6C"
                    floodOpacity="0.22"
                  />
                </filter>
              </defs>

              <ellipse cx="140" cy="96" rx="115" ry="70" fill="url(#suryaGoldGlow)" />

              <text
                x="140"
                y="144"
                textAnchor="middle"
                fill="url(#suryaGoldText)"
                filter="url(#softGoldShadow)"
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '148px',
                  fontWeight: 600,
                  letterSpacing: '-0.06em',
                }}
              >
                30
              </text>

              <motion.g
                initial={prefersReducedMotion ? false : { opacity: 0.7, rotate: -2 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.65, 1, 0.65], rotate: [-2, 1.5, -2] }
                }
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '140px 96px' }}
              >
                <ellipse
                  cx="140"
                  cy="96"
                  rx="124"
                  ry="44"
                  transform="rotate(-18 140 96)"
                  fill="none"
                  stroke="url(#suryaGoldRing)"
                  strokeWidth="1.4"
                />
                <circle cx="176" cy="44" r="3" fill="#FFF3D6" opacity="0.92" />
                <path
                  d="M176 31v26M163 44h26"
                  stroke="#FFF3D6"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </motion.g>
            </svg>

            <div className="doctor-years-label">
              <span>YEARS</span>
              <span>OF</span>
              <span>CARE</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Doctor Profile */}
        <motion.div
          className="doctor-col-profile"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={slideSide('right', 0.2)}
        >
          <span className="doctor-eyebrow">Dr. Narayanan</span>

          <h3 className="doctor-name">
            Dr.
            <br />
            Narayanan
          </h3>
          <p className="doctor-credentials">MBBS · Pediatrics</p>

          <dl className="doctor-specs">
            <div className="doctor-spec-row">
              <span className="doctor-spec-icon" aria-hidden="true">
                <Stethoscope size={17} strokeWidth={1.7} />
              </span>
              <dt>Specialization</dt>
              <span className="doctor-spec-colon" aria-hidden="true">
                :
              </span>
              <dd>Pediatrics</dd>
            </div>
            <div className="doctor-spec-row">
              <span className="doctor-spec-icon" aria-hidden="true">
                <Plus size={17} strokeWidth={2.4} />
              </span>
              <dt>Consultation</dt>
              <span className="doctor-spec-colon" aria-hidden="true">
                :
              </span>
              <dd>Child healthcare</dd>
            </div>
          </dl>

          <motion.button
            type="button"
            className="doctor-cta-btn"
            onClick={onEnquire}
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.2 }}
          >
            <span>Make an enquiry</span>
            <ArrowRight size={16} className="doctor-cta-arrow" />
          </motion.button>
        </motion.div>
      </div>

      {/* Flowing navy & metallic bronze wave along the bottom */}
      <div className="doctor-wave-wrap" aria-hidden="true">
        <svg
          className="doctor-wave-svg"
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="waveGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7447" stopOpacity="0.85" />
              <stop offset="18%" stopColor="#F0D5A3" />
              <stop offset="52%" stopColor="#C49A6C" />
              <stop offset="78%" stopColor="#3B5B99" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E8C995" />
            </linearGradient>
            <linearGradient id="waveNavy" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0C174A" />
              <stop offset="50%" stopColor="#020534" />
              <stop offset="100%" stopColor="#0B235E" />
            </linearGradient>
          </defs>
          <path
            d="M0,58 C240,8 490,82 780,108 C1040,130 1255,90 1440,34 L1440,130 L0,130 Z"
            fill="url(#waveNavy)"
          />
          <path
            d="M0,54 C240,2 490,80 780,106 C1040,128 1255,86 1440,28 L1440,42 C1255,96 1040,132 780,114 C490,94 240,18 0,62 Z"
            fill="url(#waveGold)"
          />
          <path
            d="M0,84 C290,46 535,108 860,118 C1110,125 1300,96 1440,66"
            fill="none"
            stroke="rgba(196,154,108,0.28)"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </section>
  );
}
