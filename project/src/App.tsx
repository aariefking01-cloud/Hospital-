import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Baby,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Stethoscope,
  Wind,
  X,
} from 'lucide-react';
import { DoctorSection } from './components/DoctorSection';
import { LocationSection } from './components/LocationSection';
import suryaHospitalImage from './assets/images/surya_hospital_new.jpg';

const heroImage = 'https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=1800';
const aboutImage = suryaHospitalImage;
const visualImage = 'https://images.pexels.com/photos/16204178/pexels-photo-16204178.jpeg?auto=compress&cs=tinysrgb&w=1600';

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/7447002/pexels-photo-7447002.jpeg?auto=compress&cs=tinysrgb&w=1400',
    title: 'Gentle attention',
    category: 'Child wellness',
    alt: 'A child receiving a gentle checkup from a doctor',
  },
  {
    src: 'https://images.pexels.com/photos/7446997/pexels-photo-7446997.jpeg?auto=compress&cs=tinysrgb&w=1400',
    title: 'Thoughtful care',
    category: 'Clinical environment',
    alt: 'Medical professionals caring for a young child in a bright clinic',
  },
  {
    src: 'https://images.pexels.com/photos/36078152/pexels-photo-36078152.jpeg?auto=compress&cs=tinysrgb&w=1400',
    title: 'A calm approach',
    category: 'Healthcare spaces',
    alt: 'A modern healthcare building surrounded by greenery',
  },
  {
    src: 'https://images.pexels.com/photos/13105349/pexels-photo-13105349.jpeg?auto=compress&cs=tinysrgb&w=1400',
    title: 'Prepared with purpose',
    category: 'Medical instruments',
    alt: 'A stethoscope resting on a warm neutral surface',
  },
];

const services: Array<{ number: string; title: string; text: string; icon: LucideIcon }> = [
  {
    number: '01',
    title: 'Pediatric consultations',
    text: "Dedicated consultations focused on understanding each child's health, comfort, and needs.",
    icon: Baby,
  },
  {
    number: '02',
    title: 'Child healthcare',
    text: "Compassionate guidance that supports your child's overall wellbeing through every growing stage.",
    icon: HeartPulse,
  },
  {
    number: '03',
    title: 'Pulmonology (Child & Adult)',
    text: 'Specialized respiratory and lung care consultations for both children and adults, supporting easier breathing and lasting comfort.',
    icon: Wind,
  },
];

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Doctor', 'doctor'],
  ['Services', 'services'],
  ['Gallery', 'gallery'],
  ['Location', 'location'],
  ['Contact', 'contact'],
];

const easeOut = [0.22, 1, 0.36, 1] as const;

const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, delay, ease: easeOut },
  }),
};

const lightboxSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 48 : -48,
    scale: 0.98,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.38, ease: easeOut },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -48 : 48,
    scale: 0.98,
    transition: { duration: 0.28, ease: easeOut },
  }),
};

function Logo({ light = false, compact = false, showTagline = true }: { light?: boolean; compact?: boolean; showTagline?: boolean }) {
  const gradId = light ? 'suryaLogoGoldLight' : 'suryaLogoGold';
  const arcGradId = light ? 'suryaLogoArcLight' : 'suryaLogoArc';
  return (
    <a className={`brand ${compact ? 'brand-compact' : ''} ${light ? 'brand-light' : ''}`} href="#home" aria-label="Surya Hospital — Where Care Meets Compassion">
      <span className="brand-emblem" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img">
          <defs>
            <linearGradient id={gradId} x1="8%" y1="4%" x2="92%" y2="96%">
              <stop offset="0%" stopColor="#F4D9A6" />
              <stop offset="45%" stopColor="#C99E67" />
              <stop offset="100%" stopColor="#9C6F3D" />
            </linearGradient>
          </defs>
          {/* White rounded-square badge with metallic gold border */}
          <rect
            x="2.5"
            y="2.5"
            width="59"
            height="59"
            rx="16"
            fill="#FFFFFF"
            stroke={`url(#${gradId})`}
            strokeWidth="3.5"
          />
          {/* Deep navy medical cross outline */}
          <path
            d="M25.5 14h13a2.5 2.5 0 0 1 2.5 2.5V23h6.5a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5H41v6.5a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5V41h-6.5a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5H23v-6.5a2.5 2.5 0 0 1 2.5-2.5Z"
            stroke="#00022E"
            strokeWidth="2.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* Subtle gold accent along lower-right cross arm */}
          <path
            d="M41 38v9.5a2.5 2.5 0 0 1-2.5 2.5H30"
            stroke={`url(#${gradId})`}
            strokeWidth="2.9"
            strokeLinecap="round"
          />
          {/* Stylized golden care figure */}
          <circle cx="32" cy="24.2" r="3.4" fill={`url(#${gradId})`} />
          <path
            d="M23.5 26.2c3.2 1.8 6.4 3.4 8.5 3.4 2.1 0 5.3-1.6 8.5-3.4-2.8 3.6-5.3 7.6-6.9 14.3-0.7 2.9-1.1 5.4-1.3 6.8h-0.6c-0.2-1.4-0.6-3.9-1.3-6.8-1.6-6.7-4.1-10.7-6.9-14.3Z"
            fill={`url(#${gradId})`}
          />
          {/* Flowing upward gold swoosh */}
          <path
            d="M24.2 53.5c4.5-9.2 14.2-17.2 28.3-20.4-10.8 4.4-19.6 11.4-26.2 21.8-0.7 1.1-2.6 0.2-2.1-1.4Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      </span>
      {!compact && (
        <>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-lockup">
            <span className="brand-wordmark">SURYA</span>
            <span className="brand-subword">HOSPITAL</span>
            {showTagline && (
              <span className="brand-tagline-wrap">
                <span className="brand-tagline">Where Care Meets Compassion.</span>
                <svg className="brand-tagline-arc" viewBox="0 0 180 10" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id={arcGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(196,154,108,0)" />
                      <stop offset="48%" stopColor="#E6C38E" />
                      <stop offset="100%" stopColor="rgba(196,154,108,0)" />
                    </linearGradient>
                  </defs>
                  <path d="M4 8.5 Q 92 -1.5 176 8.5" stroke={`url(#${arcGradId})`} strokeWidth="2.1" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            )}
          </span>
        </>
      )}
    </a>
  );
}

function SectionHeading({ eyebrow, title, intro, light = false }: { eyebrow: string; title: string; intro?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? 'section-heading-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

function App() {
  const prefersReducedMotion = useReducedMotion();
  const [introVisible, setIntroVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState(1);
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [mapsQuotaReached, setMapsQuotaReached] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const hasSeenIntro = window.sessionStorage.getItem('surya-intro-seen');
    if (!hasSeenIntro && !prefersReducedMotion) {
      setIntroVisible(true);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!introVisible) return undefined;
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem('surya-intro-seen', 'true');
      setIntroVisible(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [introVisible]);

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0);
      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 160 && rect.bottom > 160;
      });
      if (current) setActiveSection(current.id);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || selectedImage !== null || introVisible ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [introVisible, menuOpen, selectedImage]);

  const moveGallery = useCallback((direction: number) => {
    setSlideDirection(direction);
    setSelectedImage((current) =>
      current === null ? null : (current + direction + galleryImages.length) % galleryImages.length
    );
  }, []);

  useEffect(() => {
    if (selectedImage === null) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedImage(null);
      if (event.key === 'ArrowRight') moveGallery(1);
      if (event.key === 'ArrowLeft') moveGallery(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moveGallery, selectedImage]);

  const selectedGalleryImage = useMemo(
    () => (selectedImage === null ? null : galleryImages[selectedImage]),
    [selectedImage]
  );

  const closeIntro = () => {
    window.sessionStorage.setItem('surya-intro-seen', 'true');
    setIntroVisible(false);
  };

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    setFormMessage('');
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const childAge = String(formData.get('childAge') ?? '').trim();
    const reason = String(formData.get('reason') ?? '').trim();

    if (!name || !phone || !childAge || !reason) {
      setFormError('Please complete the required fields so the care team can respond to your enquiry.');
      return;
    }

    const message = [
      'Hello Surya Hospital, I would like to make a consultation enquiry.',
      `Parent / patient name: ${name}`,
      `Phone: ${phone}`,
      `Child age: ${childAge}`,
      `Preferred date: ${String(formData.get('date') || 'Not specified')}`,
      `Preferred time: ${String(formData.get('time') || 'Not specified')}`,
      `Reason: ${reason}`,
    ].join('\n');

    window.open(`https://wa.me/918870398235?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormMessage('Your enquiry is ready to send in WhatsApp. The hospital team will respond to confirm availability.');
    event.currentTarget.reset();
  };

  return (
    <div className="site-shell">
      {mapsQuotaReached && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[110] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} />

      <AnimatePresence>
        {introVisible && (
          <motion.div
            key="intro-screen"
            className="intro-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            <div className="intro-glow intro-glow-one" />
            <div className="intro-glow intro-glow-two" />
            <motion.div
              className="intro-content"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.85, ease: easeOut }}
            >
              <motion.div
                className="intro-logo"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.75, ease: easeOut }}
              >
                <Logo light showTagline={false} />
              </motion.div>
              <motion.p
                className="intro-tagline"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.6 }}
              >
                Where care meets compassion.
              </motion.p>
            </motion.div>
            <button type="button" className="intro-skip" onClick={closeIntro}>
              Skip introduction <ArrowRight size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="site-header">
        <div className="container nav-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map(([label, id]) => (
              <button
                type="button"
                className={activeSection === id ? 'nav-link nav-link-active' : 'nav-link'}
                key={id}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="header-phone" href="tel:+918870398235">
              <Phone size={16} /> <span>+91 88703 98235</span>
            </a>
            <button type="button" className="button button-small button-dark" onClick={() => scrollTo('appointment')}>
              Enquire now <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-nav"
              className="mobile-nav mobile-nav-visible"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.24, ease: easeOut }}
            >
              {navItems.map(([label, id]) => (
                <button type="button" key={id} onClick={() => scrollTo(id)}>
                  {label}
                </button>
              ))}
              <button type="button" className="button button-dark" onClick={() => scrollTo('appointment')}>
                Enquire now <ArrowUpRight size={15} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section className="hero-section dark-section" id="home">
          <div className="hero-image" style={{ backgroundImage: `url(${heroImage})` }} />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <motion.div className="hero-quick-actions" initial="hidden" animate="visible" custom={0} variants={reveal}>
              <a className="hero-quick-btn hero-quick-call" href="tel:+918870398235" aria-label="Call Surya Hospital at +91 88703 98235">
                <span className="hero-quick-icon" aria-hidden="true"><Phone size={15} /></span>
                <span>+91 88703 98235</span>
              </a>
              <a
                className="hero-quick-btn hero-quick-whatsapp"
                href="https://wa.me/918870398235"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Surya Hospital on WhatsApp"
              >
                <span className="hero-quick-icon" aria-hidden="true"><MessageCircle size={15} /></span>
                <span>WhatsApp</span>
              </a>
            </motion.div>
            <motion.div initial="hidden" animate="visible" custom={0.06} variants={reveal}>
              <span className="hero-kicker">
                Pediatric care, thoughtfully delivered
              </span>
            </motion.div>
            <motion.h1 className="hero-title" initial="hidden" animate="visible" custom={0.12} variants={reveal}>
              <span className="hero-brand-primary">Surya</span>{' '}
              <span className="hero-brand-accent">Hospital</span>
            </motion.h1>
            <motion.p className="hero-tagline" initial="hidden" animate="visible" custom={0.18} variants={reveal}>
              Exceptional care. <em>A healthier tomorrow.</em>
            </motion.p>
            <motion.p className="hero-copy" initial="hidden" animate="visible" custom={0.26} variants={reveal}>
              Surya Hospital, located in Manjakuppam, Cuddalore, Tamil Nadu, provides pediatric consultations, child healthcare and pulmonology services for children and adults.
            </motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="visible" custom={0.32} variants={reveal}>
              <button type="button" className="button button-light" onClick={() => scrollTo('about')}>
                Explore our hospital <ArrowUpRight size={16} />
              </button>
              <button type="button" className="text-link text-link-light" onClick={() => scrollTo('appointment')}>
                Book an appointment <ArrowRight size={16} />
              </button>
            </motion.div>
            <motion.div className="hero-note" initial="hidden" animate="visible" custom={0.42} variants={reveal}>
              <span>Supporting families in Cuddalore since 1994</span>
            </motion.div>
          </div>
          <div className="hero-side-note">Care <span>•</span> Compassion <span>•</span> Confidence</div>
          <button type="button" className="scroll-cue" onClick={() => scrollTo('about')} aria-label="Scroll to hospital introduction">
            <span>Scroll to discover</span>
            <ArrowDown size={17} />
          </button>
        </section>

        <section className="about-section light-section" id="about">
          <div className="container about-layout">
            <motion.div
              className="about-image-wrap"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0}
              variants={reveal}
            >
              <div className="image-frame image-frame-large">
                <img src={aboutImage} alt="Brand-new modern Surya Hospital building exterior" loading="lazy" referrerPolicy="no-referrer" />
              </div>
              <div className="image-caption">
                <span className="caption-dot" /> Surya Hospital
              </div>
            </motion.div>
            <motion.div
              className="about-copy"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0.1}
              variants={reveal}
            >
              <SectionHeading
                eyebrow="Our approach"
                title="Healthcare beyond expectations."
                intro="At Surya Hospital, we believe every child deserves compassionate attention and dedicated healthcare."
              />
              <p className="body-copy">
                Our focus is on supporting children’s health through professional pediatric consultations and a caring approach. Every conversation begins with listening, every visit with reassurance, and every recommendation with your child’s wellbeing in mind.
              </p>
              <button type="button" className="text-link text-link-dark" onClick={() => scrollTo('doctor')}>
                Meet the doctor <ArrowRight size={16} />
              </button>
              <div className="about-signature">
                <span className="signature-mark">S</span>
                <div>
                  <strong>Surya Hospital</strong>
                  <small>Care with a human touch</small>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <DoctorSection onEnquire={() => scrollTo('appointment')} />

        <section className="services-section light-section" id="services">
          <div className="container">
            <motion.div
              className="services-top"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0}
              variants={reveal}
            >
              <SectionHeading
                eyebrow="What we do"
                title="Our healthcare services."
                intro="A focused approach to the moments that matter most in your child’s health journey."
              />
            </motion.div>
            <div className="services-list">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.article
                    className={`service-row service-row-${index + 1}`}
                    key={service.number}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={index * 0.12}
                    variants={reveal}
                  >
                    <div className="service-icon"><Icon size={24} strokeWidth={1.5} /></div>
                    <div className="service-content">
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                    </div>
                    <button
                      type="button"
                      className="service-arrow"
                      onClick={() => scrollTo('appointment')}
                      aria-label={`Enquire about ${service.title}`}
                    >
                      <ArrowUpRight size={21} />
                    </button>
                  </motion.article>
                );
              })}
            </div>
            <motion.div
              className="service-note"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.15}
              variants={reveal}
            >
              <Sparkles size={18} />
              <span>Clear conversations. Calm decisions. Care that feels personal.</span>
            </motion.div>
          </div>
        </section>

        <section className="visual-section dark-section">
          <div className="visual-image" style={{ backgroundImage: `url(${visualImage})` }} />
          <div className="visual-overlay" />
          <div className="container visual-layout">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0}
              variants={reveal}
              className="visual-copy"
            >
              <span className="eyebrow eyebrow-light">The experience</span>
              <h2>Care.<br /><em>Compassion.</em><br />Confidence.</h2>
              <p>A calm, considered environment helps children feel safe and families feel heard.</p>
            </motion.div>
            <motion.div
              className="visual-card"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.18, duration: 0.78, ease: easeOut }}
            >
              <div className="visual-card-top">
                <Stethoscope size={24} />
              </div>
              <div>
                <strong>The little details<br />matter.</strong>
                <span>Thoughtful care, every step.</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="gallery-section light-section" id="gallery">
          <div className="container">
            <motion.div
              className="gallery-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0}
              variants={reveal}
            >
              <SectionHeading
                eyebrow="Visual stories"
                title="A closer look at care."
                intro="Representative imagery from the world of thoughtful healthcare, selected to reflect our calm and caring approach."
              />
            </motion.div>
            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <motion.button
                  type="button"
                  className={`gallery-item gallery-item-${index + 1}`}
                  key={image.src}
                  onClick={() => {
                    setSlideDirection(1);
                    setSelectedImage(index);
                  }}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.12 }}
                  custom={index * 0.08}
                  variants={reveal}
                >
                  <img src={image.src} alt={image.alt} loading="lazy" referrerPolicy="no-referrer" />
                  <span className="gallery-shade" />
                  <span className="gallery-meta">
                    <small>{image.category}</small>
                    <strong>{image.title}</strong>
                  </span>
                  <span className="gallery-open">
                    <ArrowUpRight size={18} />
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <section className="appointment-section dark-section" id="appointment">
          <div className="container appointment-layout">
            <motion.div
              className="appointment-copy"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0}
              variants={reveal}
            >
              <span className="eyebrow eyebrow-light">Start a conversation</span>
              <h2>Your child’s health <em>matters.</em></h2>
              <p>Share a few details and we’ll help you take the next step. This is an enquiry only; the hospital team will respond to confirm availability.</p>
            </motion.div>
            <motion.form
              className="enquiry-form"
              onSubmit={handleSubmit}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0.12}
              variants={reveal}
            >
              <div className="form-heading">
                <span>Consultation enquiry</span>
                <small>Fields marked * are required</small>
              </div>
              <div className="form-grid">
                <label><span>Parent or patient name *</span><input name="name" type="text" placeholder="Your full name" /></label>
                <label><span>Phone number *</span><input name="phone" type="tel" placeholder="+91" /></label>
                <label><span>Child’s age *</span><input name="childAge" type="text" placeholder="e.g. 6 years" /></label>
                <label><span>Preferred date</span><input name="date" type="date" /></label>
                <label>
                  <span>Preferred time</span>
                  <select name="time" defaultValue="">
                    <option value="" disabled>Select a time</option>
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                  </select>
                </label>
                <label><span>Consultation reason *</span><input name="reason" type="text" placeholder="How can we help?" /></label>
              </div>
              {formError && <p className="form-feedback form-error">{formError}</p>}
              {formMessage && <p className="form-feedback form-success">{formMessage}</p>}
              <button className="button button-bronze form-submit" type="submit">
                Continue to WhatsApp <MessageCircle size={17} />
              </button>
            </motion.form>
          </div>
        </section>

        <LocationSection quotaReached={mapsQuotaReached} />

        <section className="contact-section contact-soft-band" id="contact">
          <div className="container contact-layout">
            <motion.div
              className="contact-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0}
              variants={reveal}
            >
              <SectionHeading
                eyebrow="Find us"
                title="Here when you need us."
                intro="A familiar place for thoughtful pediatric consultations in the heart of Cuddalore."
              />
            </motion.div>
            <motion.div
              className="contact-details"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0.12}
              variants={reveal}
            >
              <div className="address-block">
                <MapPin size={21} />
                <div>
                  <span>Visit Surya Hospital</span>
                  <address>Nethaji Road,<br />Manjakuppam,<br />Cuddalore, Tamil Nadu – 607001.</address>
                  <a
                    className="text-link text-link-dark"
                    href="https://www.google.com/maps/search/?api=1&query=Surya+Hospital+Nethaji+Road+Manjakuppam+Cuddalore"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
              <div className="contact-actions">
                <a href="tel:+918870398235">
                  <span><Phone size={18} /></span>
                  <div><small>Call us</small><strong>+91 88703 98235</strong></div>
                </a>
                <a href="https://wa.me/918870398235" target="_blank" rel="noopener noreferrer">
                  <span><MessageCircle size={18} /></span>
                  <div><small>WhatsApp us</small><strong>Start a conversation</strong></div>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="site-footer dark-section">
        <div className="container footer-top">
          <div className="footer-brand">
            <Logo light showTagline={false} />
            <p>Where care meets compassion.<br />A healthier tomorrow, together.</p>
          </div>
          <div className="footer-column">
            <span>Explore</span>
            {navItems.slice(0, 6).map(([label, id]) => (
              <button type="button" key={id} onClick={() => scrollTo(id)}>{label}</button>
            ))}
          </div>
          <div className="footer-column">
            <span>Services</span>
            <button type="button" onClick={() => scrollTo('services')}>Pediatric consultations</button>
            <button type="button" onClick={() => scrollTo('services')}>Child healthcare</button>
            <button type="button" onClick={() => scrollTo('services')}>Pulmonology (Child & Adult)</button>
            <button type="button" onClick={() => scrollTo('appointment')}>Make an enquiry</button>
          </div>
          <div className="footer-column footer-contact">
            <span>Contact</span>
            <a href="tel:+918870398235">+91 88703 98235</a>
            <a href="https://wa.me/918870398235" target="_blank" rel="noopener noreferrer">WhatsApp enquiry</a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Surya+Hospital+Nethaji+Road+Manjakuppam+Cuddalore"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cuddalore, Tamil Nadu
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Surya Hospital. All rights reserved.</span>
          <span className="footer-caption">Care. Compassion. Confidence.</span>
        </div>
      </footer>

      <AnimatePresence>
        {selectedGalleryImage && selectedImage !== null && (
          <motion.div
            key="lightbox"
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close gallery"
            >
              <X size={23} />
            </button>
            <button
              type="button"
              className="lightbox-arrow lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                moveGallery(-1);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>
            <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
              <AnimatePresence mode="wait" custom={slideDirection}>
                <motion.div
                  key={selectedGalleryImage.src}
                  custom={slideDirection}
                  variants={prefersReducedMotion ? undefined : lightboxSlideVariants}
                  initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
                  animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
                  exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                  className="lightbox-slide"
                >
                  <img src={selectedGalleryImage.src} alt={selectedGalleryImage.alt} referrerPolicy="no-referrer" />
                  <div className="lightbox-caption">
                    <span>{selectedGalleryImage.category}</span>
                    <strong>{selectedGalleryImage.title}</strong>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <button
              type="button"
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                moveGallery(1);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
