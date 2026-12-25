import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';

const HOSPITAL_NAME = 'SURYA HOSPITAL';
const HOSPITAL_ADDRESS_QUERY =
  'Surya Hospital, Nethaji Road, Manjakuppam, Cuddalore, Tamil Nadu 607001, India';
const HOSPITAL_PHONE_DISPLAY = '+91 88703 98235';
const HOSPITAL_PHONE_TEL = '+918870398235';

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  HOSPITAL_ADDRESS_QUERY
)}`;
const OPEN_IN_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  HOSPITAL_ADDRESS_QUERY
)}`;

const easeOut = [0.22, 1, 0.36, 1] as const;

export function LocationSection({ quotaReached = false }: { quotaReached?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');

  const mapsApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim();

  const embedSrc =
    mapsApiKey && !quotaReached
      ? `https://www.google.com/maps/embed/v1/place?${new URLSearchParams({
          key: mapsApiKey,
          q: HOSPITAL_ADDRESS_QUERY,
          zoom: '16',
          maptype: mapType,
          language: 'en',
          region: 'IN',
        }).toString()}`
      : '';

  return (
    <section className="location-section" id="location" aria-labelledby="location-heading">
      <div className="container">
        {/* Heading reveal */}
        <motion.div
          className="location-header"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.72, ease: easeOut }}
        >
          <span className="location-eyebrow">Location & directions</span>
          <h2 id="location-heading">Find Your Way to Better Care.</h2>
          <p className="location-subtitle">
            Visit Surya Hospital for compassionate healthcare and pediatric consultations.
          </p>
        </motion.div>

        {/* Responsive split: Desktop side-by-side, Mobile map first / info below */}
        <div className="location-grid">
          {/* Interactive Google Map Card */}
          <motion.div
            className="location-map-column"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 18 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.72, delay: 0.06, ease: easeOut }}
          >
            <div className="location-map-card">
              <div className="location-map-toolbar">
                <div className="location-map-label">
                  <MapPin size={14} aria-hidden="true" />
                  <span>Nethaji Road · Manjakuppam, Cuddalore</span>
                </div>
                {embedSrc && (
                  <div className="location-map-toggle" role="group" aria-label="Map view mode">
                    <button
                      type="button"
                      className={mapType === 'roadmap' ? 'is-active' : ''}
                      onClick={() => setMapType('roadmap')}
                      aria-pressed={mapType === 'roadmap'}
                    >
                      Map
                    </button>
                    <button
                      type="button"
                      className={mapType === 'satellite' ? 'is-active' : ''}
                      onClick={() => setMapType('satellite')}
                      aria-pressed={mapType === 'satellite'}
                    >
                      Satellite
                    </button>
                  </div>
                )}
              </div>

              <div className="location-map-frame">
                {embedSrc ? (
                  <iframe
                    key={mapType}
                    title="Interactive Google Map showing Surya Hospital, Nethaji Road, Manjakuppam, Cuddalore"
                    src={embedSrc}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="location-iframe"
                  />
                ) : (
                  <div className="location-map-fallback">
                    <div className="location-fallback-icon" aria-hidden="true">
                      <MapPin size={28} />
                    </div>
                    <h3>{HOSPITAL_NAME}</h3>
                    <p>
                      {quotaReached
                        ? 'The interactive map preview is temporarily paused due to usage limits. Use the links below to open directions directly in Google Maps.'
                        : 'Open Surya Hospital directly in Google Maps to view live map pins, zoom in, and plan your route.'}
                    </p>
                    <div className="location-fallback-actions">
                      <a
                        href={DIRECTIONS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="location-btn location-btn-primary"
                      >
                        <Navigation size={15} />
                        <span>Get Directions</span>
                      </a>
                      <a
                        href={OPEN_IN_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="location-btn location-btn-secondary"
                      >
                        <ExternalLink size={15} />
                        <span>Open in Google Maps</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Information Panel */}
          <motion.aside
            className="location-info-panel"
            aria-label="Hospital location details"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.72, delay: 0.12, ease: easeOut }}
          >
            <div className="location-panel-top">
              <span className="location-panel-kicker">Hospital location</span>
              <h3>{HOSPITAL_NAME}</h3>
            </div>

            <div className="location-panel-details">
              <div className="location-detail-item">
                <span className="location-detail-icon" aria-hidden="true">
                  <MapPin size={18} strokeWidth={1.7} />
                </span>
                <div>
                  <span className="location-detail-label">Location</span>
                  <address>
                    Nethaji Road, Manjakuppam,
                    <br />
                    Cuddalore, Tamil Nadu – 607001.
                  </address>
                </div>
              </div>

              <div className="location-detail-item">
                <span className="location-detail-icon" aria-hidden="true">
                  <Phone size={18} strokeWidth={1.7} />
                </span>
                <div>
                  <span className="location-detail-label">Phone</span>
                  <a href={`tel:${HOSPITAL_PHONE_TEL}`} className="location-phone-link">
                    {HOSPITAL_PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>

            <div className="location-actions">
              <motion.a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="location-btn location-btn-primary"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.18 }}
              >
                <Navigation size={16} aria-hidden="true" />
                <span>Get Directions</span>
                <ArrowUpRight size={15} className="location-btn-trailing" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={`tel:${HOSPITAL_PHONE_TEL}`}
                className="location-btn location-btn-bronze"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.18 }}
              >
                <Phone size={16} aria-hidden="true" />
                <span>Call Hospital</span>
                <span className="location-btn-meta">{HOSPITAL_PHONE_DISPLAY}</span>
              </motion.a>

              <motion.a
                href={OPEN_IN_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="location-btn location-btn-secondary"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.18 }}
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ArrowUpRight size={15} className="location-btn-trailing" aria-hidden="true" />
              </motion.a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
