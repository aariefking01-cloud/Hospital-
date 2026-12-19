import { FormEvent, useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Baby,
  Check,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';

const heroImage = 'https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=1800';
const aboutImage = 'https://images.pexels.com/photos/39192347/pexels-photo-39192347.jpeg?auto=compress&cs=tinysrgb&w=1200';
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
];

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Doctor', 'doctor'],
  ['Services', 'services'],
  ['Gallery', 'gallery'],
  ['Contact', 'contact'],
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const } },
};

function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <a className={`brand ${compact ? 'brand-compact' : ''}`} href="#home" aria-label="Surya Hospital home">
      <span className={`brand-mark ${light ? 'brand-mark-light' : ''}`} aria-hidden="true">
        <svg viewBox="0 0 40 40" role="img">
          <path d="M9 20V11.5A3.5 3.5 0 0 1 12.5 8H22v7.5A3.5 3.5 0 0 1 18.5 19H9Z" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M31 20v8.5a3.5 3.5 0 0 1-3.5 3.5H18v-7.5a3.5 3.5 0 0 1 3.5-3.5H31Z" fill="none" stroke="var(--brand-accent)" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 15.5 18 20l4 4.5" fill="none" stroke="var(--brand-accent)" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>SURYA</strong>
          <span>HOSPITAL</span>
        </span>
      )}
    </a>
  );
}

function SectionHeading({ eyebrow, title, intro, light = false }: { eyebrow: string; title: string; intro?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? 'section-heading-light' : ''}`}>
      <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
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
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState('');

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
    }, 3300);
    return () => window.clearTimeout(timer);
  }, [introVisible]);

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0);
      const current = sections.find((section) => section.getBoundingClientRect().top <= 150 && section.getBoundingClientRect().bottom > 150);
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

  const selectedGalleryImage = useMemo(() => selectedImage === null ? null : galleryImages[selectedImage], [selectedImage]);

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
      `Preferred date: ${String(formData.get('date') ?? 'Not specified')}`,
      `Preferred time: ${String(formData.get('time') ?? 'Not specified')}`,
      `Reason: ${reason}`,
    ].join('\n');

    window.open(`https://wa.me/919442638550?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormMessage('Your enquiry is ready to send in WhatsApp. The hospital team will respond to confirm availability.');
    event.currentTarget.reset();
  };

  const moveGallery = (direction: number) => {
    if (selectedImage === null) return;
    setSelectedImage((selectedImage + direction + galleryImages.length) % galleryImages.length);
  };

  return (
    <div className="site-shell">
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} />

      {introVisible && (
        <motion.div className="intro-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="intro-glow intro-glow-one" />
          <div className="intro-glow intro-glow-two" />
          <motion.div className="intro-content" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            <motion.div className="intro-logo" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>
              <Logo light />
            </motion.div>
            <motion.div className="intro-rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.85, duration: 0.8 }} />
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>Where care meets compassion.</motion.p>
          </motion.div>
          <button className="intro-skip" onClick={closeIntro}>Skip introduction <ArrowRight size={14} /></button>
        </motion.div>
      )}

      <header className="site-header">
        <div className="container nav-inner">
          <Logo />
          <nav className={`desktop-nav ${menuOpen ? 'desktop-nav-open' : ''}`} aria-label="Primary navigation">
            {navItems.map(([label, id]) => (
              <button className={activeSection === id ? 'nav-link nav-link-active' : 'nav-link'} key={id} onClick={() => scrollTo(id)}>{label}</button>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="header-phone" href="tel:+919442638550"><Phone size={16} /> <span>+91 94426 38550</span></a>
            <button className="button button-small button-dark" onClick={() => scrollTo('appointment')}>Enquire now <ArrowUpRight size={15} /></button>
            <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <div className={`mobile-nav ${menuOpen ? 'mobile-nav-visible' : ''}`}>
          {navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
          <button className="button button-dark" onClick={() => scrollTo('appointment')}>Enquire now <ArrowUpRight size={15} /></button>
        </div>
      </header>

      <main>
        <section className="hero-section dark-section" id="home">
          <div className="hero-image" style={{ backgroundImage: `url(${heroImage})` }} />
          <div className="hero-overlay" />
          <div className="hero-grid" />
          <div className="container hero-content">
            <motion.div initial="hidden" animate="visible" variants={reveal}>
              <span className="hero-kicker"><span className="pulse-dot" /> Pediatric care, thoughtfully delivered</span>
            </motion.div>
            <motion.h1 initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.12 }}>Exceptional care.<br /><em>A healthier tomorrow.</em></motion.h1>
            <motion.p className="hero-copy" initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.22 }}>Dedicated to compassionate pediatric consultations and quality child healthcare, supporting the wellbeing of every child.</motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.32 }}>
              <button className="button button-light" onClick={() => scrollTo('about')}>Explore our hospital <ArrowUpRight size={16} /></button>
              <button className="text-link text-link-light" onClick={() => scrollTo('appointment')}>Book an appointment <ArrowRight size={16} /></button>
            </motion.div>
            <motion.div className="hero-note" initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.42 }}>
              <span className="note-line" />
              <span>Supporting families in Cuddalore since 1994</span>
            </motion.div>
          </div>
          <div className="hero-side-note">Care <span>•</span> Compassion <span>•</span> Confidence</div>
          <button className="scroll-cue" onClick={() => scrollTo('about')} aria-label="Scroll to hospital introduction"><span>Scroll to discover</span><ArrowDown size={17} /></button>
        </section>

        <section className="about-section light-section" id="about">
          <div className="container about-layout">
            <motion.div className="about-image-wrap" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
              <div className="image-frame image-frame-large"><img src={aboutImage} alt="Doctor talking with a family in a clinical setting" loading="lazy" /></div>
              <div className="image-caption"><span className="caption-dot" /> Representative healthcare imagery</div>
              <div className="about-number">01</div>
            </motion.div>
            <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={reveal}>
              <SectionHeading eyebrow="Our approach" title="Healthcare beyond expectations." intro="At Surya Hospital, we believe every child deserves compassionate attention and dedicated healthcare." />
              <p className="body-copy">Our focus is on supporting children’s health through professional pediatric consultations and a caring approach. Every conversation begins with listening, every visit with reassurance, and every recommendation with your child’s wellbeing in mind.</p>
              <button className="text-link text-link-dark" onClick={() => scrollTo('doctor')}>Meet the doctor <ArrowRight size={16} /></button>
              <div className="about-signature"><span className="signature-mark">S</span><div><strong>Surya Hospital</strong><small>Care with a human touch</small></div></div>
            </motion.div>
          </div>
        </section>

        <section className="doctor-section dark-section" id="doctor">
          <div className="doctor-orbit orbit-one" />
          <div className="doctor-orbit orbit-two" />
          <div className="container doctor-layout">
            <motion.div className="doctor-intro" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
              <SectionHeading light eyebrow="The doctor" title="Experience that listens." intro="A steady presence for families, with a commitment to thoughtful pediatric care." />
              <div className="doctor-quote"><Quote size={25} /><p>“A child’s comfort is the beginning of good care.”</p></div>
            </motion.div>
            <motion.div className="doctor-profile" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
              <div className="doctor-years"><span>30</span><small>years<br />of care</small></div>
              <div className="doctor-details"><span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Dr. Narayanan</span><h3>Dr. Narayanan</h3><p className="doctor-role">MBBS · Pediatrics</p><div className="detail-list"><div><span>Specialization</span><strong>Pediatrics</strong></div><div><span>Consultation</span><strong>Child healthcare</strong></div></div><button className="button button-outline-light" onClick={() => scrollTo('appointment')}>Make an enquiry <ArrowUpRight size={16} /></button></div>
            </motion.div>
          </div>
          <div className="doctor-bottom-line container"><span>02</span><span>Professional care. Personal attention.</span></div>
        </section>

        <section className="services-section light-section" id="services">
          <div className="container">
            <motion.div className="services-top" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
              <SectionHeading eyebrow="What we do" title="Our healthcare services." intro="A focused approach to the moments that matter most in your child’s health journey." />
              <span className="section-index">03 <span className="index-line" /></span>
            </motion.div>
            <div className="services-list">
              {services.map((service, index) => {
                const Icon = service.icon;
                return <motion.article className={`service-row service-row-${index + 1}`} key={service.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal} transition={{ delay: index * 0.12 }}>
                  <span className="service-number">{service.number}</span><div className="service-icon"><Icon size={24} strokeWidth={1.5} /></div><div className="service-content"><h3>{service.title}</h3><p>{service.text}</p></div><button className="service-arrow" onClick={() => scrollTo('appointment')} aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={21} /></button>
                </motion.article>;
              })}
            </div>
            <motion.div className="service-note" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><Sparkles size={18} /><span>Clear conversations. Calm decisions. Care that feels personal.</span></motion.div>
          </div>
        </section>

        <section className="visual-section dark-section">
          <div className="visual-image" style={{ backgroundImage: `url(${visualImage})` }} />
          <div className="visual-overlay" />
          <div className="container visual-layout">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal} className="visual-copy"><span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> The experience</span><h2>Care.<br /><em>Compassion.</em><br />Confidence.</h2><p>A calm, considered environment helps children feel safe and families feel heard.</p></motion.div>
            <motion.div className="visual-card" initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: 0.2, duration: 0.8 }}><div className="visual-card-top"><span>04 / 06</span><Stethoscope size={22} /></div><div><strong>The little details<br />matter.</strong><span>Thoughtful care, every step.</span></div><div className="visual-card-line" /></motion.div>
          </div>
        </section>

        <section className="gallery-section light-section" id="gallery">
          <div className="container">
            <motion.div className="gallery-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}><SectionHeading eyebrow="Visual stories" title="A closer look at care." intro="Representative imagery from the world of thoughtful healthcare, selected to reflect our calm and caring approach." /><span className="section-index">04 <span className="index-line" /></span></motion.div>
            <div className="gallery-grid">
              {galleryImages.map((image, index) => <motion.button className={`gallery-item gallery-item-${index + 1}`} key={image.src} onClick={() => setSelectedImage(index)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={reveal} transition={{ delay: index * 0.08 }}><img src={image.src} alt={image.alt} loading="lazy" /><span className="gallery-shade" /><span className="gallery-meta"><small>{image.category}</small><strong>{image.title}</strong></span><span className="gallery-open"><ArrowUpRight size={18} /></span></motion.button>)}
            </div>
          </div>
        </section>

        <section className="appointment-section dark-section" id="appointment">
          <div className="appointment-art art-cross" /><div className="appointment-art art-ring" />
          <div className="container appointment-layout">
            <motion.div className="appointment-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}><span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Start a conversation</span><h2>Your child’s health <em>matters.</em></h2><p>Share a few details and we’ll help you take the next step. This is an enquiry only; the hospital team will respond to confirm availability.</p><div className="appointment-points"><span><Check size={15} /> No online payment</span><span><Check size={15} /> No data stored here</span></div></motion.div>
            <motion.form className="enquiry-form" onSubmit={handleSubmit} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}><div className="form-heading"><span>Consultation enquiry</span><small>Fields marked * are required</small></div><div className="form-grid"><label><span>Parent or patient name *</span><input name="name" type="text" placeholder="Your full name" /></label><label><span>Phone number *</span><input name="phone" type="tel" placeholder="+91" /></label><label><span>Child’s age *</span><input name="childAge" type="text" placeholder="e.g. 6 years" /></label><label><span>Preferred date</span><input name="date" type="date" /></label><label><span>Preferred time</span><select name="time" defaultValue=""><option value="" disabled>Select a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label><label><span>Consultation reason *</span><input name="reason" type="text" placeholder="How can we help?" /></label></div>{formError && <p className="form-feedback form-error">{formError}</p>}{formMessage && <p className="form-feedback form-success">{formMessage}</p>}<button className="button button-bronze form-submit" type="submit">Continue to WhatsApp <MessageCircle size={17} /></button></motion.form>
          </div>
        </section>

        <section className="contact-section light-section" id="contact">
          <div className="container contact-layout">
            <motion.div className="contact-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}><SectionHeading eyebrow="Find us" title="Here when you need us." intro="A familiar place for thoughtful pediatric consultations in the heart of Cuddalore." /><span className="section-index">05 <span className="index-line" /></span></motion.div>
            <motion.div className="contact-details" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}><div className="address-block"><MapPin size={21} /><div><span>Visit Surya Hospital</span><address>Nethaji Road,<br />Manjakuppam,<br />Cuddalore, Tamil Nadu – 607001.</address><a className="text-link text-link-dark" href="https://www.google.com/maps/search/?api=1&query=Surya+Hospital+Nethaji+Road+Manjakuppam+Cuddalore" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a></div></div><div className="contact-actions"><a href="tel:+919442638550"><span><Phone size={18} /></span><div><small>Call us</small><strong>+91 94426 38550</strong></div></a><a href="https://wa.me/919442638550" target="_blank" rel="noreferrer"><span><MessageCircle size={18} /></span><div><small>WhatsApp us</small><strong>Start a conversation</strong></div></a></div></motion.div>
          </div>
        </section>
      </main>

      <footer className="site-footer dark-section">
        <div className="container footer-top"><div className="footer-brand"><Logo light /><p>Where care meets compassion.<br />A healthier tomorrow, together.</p></div><div className="footer-column"><span>Explore</span>{navItems.slice(0, 5).map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}</div><div className="footer-column"><span>Services</span><button onClick={() => scrollTo('services')}>Pediatric consultations</button><button onClick={() => scrollTo('services')}>Child healthcare</button><button onClick={() => scrollTo('appointment')}>Make an enquiry</button></div><div className="footer-column footer-contact"><span>Contact</span><a href="tel:+919442638550">+91 94426 38550</a><a href="https://wa.me/919442638550" target="_blank" rel="noreferrer">WhatsApp enquiry</a><a href="https://www.google.com/maps/search/?api=1&query=Surya+Hospital+Nethaji+Road+Manjakuppam+Cuddalore" target="_blank" rel="noreferrer">Cuddalore, Tamil Nadu</a></div></div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Surya Hospital. All rights reserved.</span><span className="footer-caption">Care. Compassion. Confidence.</span><a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Surya Hospital on Instagram"><Instagram size={17} /></a></div>
      </footer>

      {selectedGalleryImage && selectedImage !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={() => setSelectedImage(null)}><button className="lightbox-close" onClick={() => setSelectedImage(null)} aria-label="Close gallery"><X size={23} /></button><button className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); moveGallery(-1); }} aria-label="Previous image"><ChevronLeft size={28} /></button><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><img src={selectedGalleryImage.src} alt={selectedGalleryImage.alt} /><div><span>{selectedGalleryImage.category}</span><strong>{selectedGalleryImage.title}</strong></div></div><button className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); moveGallery(1); }} aria-label="Next image"><ChevronRight size={28} /></button></div>}
    </div>
  );
}

export default App;
