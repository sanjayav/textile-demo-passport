import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  ChevronDown,
  Leaf,
  Droplets,
  Zap,
  Award,
  Check,
  ExternalLink,
  Share2,
  Download,
  Box,
  MapPin,
  ArrowRight,
  Activity,
  FileText,
  Thermometer,
  Wind,
  Star,
  Clock,
  X,
  QrCode,
  CheckCircle,
  User,
  Mail,
  Send,
  Recycle,
  Scissors,
  Shirt
} from 'lucide-react';


/* --- REALISTIC INDIAN TEXTILE DATA --- */
/* SUSTAINABLE COTTON GARMENT MADE IN INDIA */
const PRODUCT = {
  name: 'Polytrail',
  id: 'DPP-IND-2025-CT-1847',
  description: 'Premium sustainable cotton garment crafted with 100% organic cotton from Gujarat. Tracked from farm to finish through Aeiforo blockchain technology. GOTS certified and fully traceable across the Indian textile supply chain.',
  image: '/premium_jumper.png',
  category: 'Premium Cotton Apparel',
  weight: '280 GSM',
  fabric: '100% Organic Cotton',
  size: 'L (40-42)',
  color: 'Natural Indigo',
  style: 'Premium Knit'
};

const SUPPLY_CHAIN = [
  { step: 1, title: 'Organic Cotton Farming', location: 'Bhavnagar, Gujarat', date: 'Oct 15, 2024', desc: 'Sourced from certified organic farms. Hand-picked Shankar-6 variety cotton grown using natural farming methods.' },
  { step: 2, title: 'Ginning & Spinning', location: 'Ahmedabad, Gujarat', date: 'Nov 20, 2024', desc: 'Processed at Arvind Mills. Ring-spun 40s count combed yarn with zero water waste technology.' },
  { step: 3, title: 'Natural Dyeing', location: 'Tirupur, Tamil Nadu', date: 'Dec 12, 2024', desc: 'Eastman Exports. Natural indigo dyeing using traditional techniques with ZDHC compliant processes.' },
  { step: 4, title: 'Garment Manufacturing', location: 'Bengaluru, Karnataka', date: 'Jan 08, 2025', desc: 'Shahi Exports Pvt Ltd. Cut-make-trim with Fair Trade certification and living wage compliance.' },
  { step: 5, title: 'Quality & Distribution', location: 'Mumbai, Maharashtra', date: 'Jan 25, 2025', desc: 'Final quality check and carbon-neutral distribution via Blue Dart. Ready for retail across India.' },
];

const CERTIFICATIONS = [
  { title: 'Global Organic Textile Standard (GOTS) v6.0', id: 'GOTS-IND-8492-2024', authority: 'Control Union India' },
  { title: 'Fair Trade Certified™', id: 'FT-IND-2025-847', authority: 'Fair Trade India' },
  { title: 'SA8000:2014 Social Accountability', id: 'SA-IND-9921-2024', authority: 'SAI India' },
  { title: 'ZDHC MRSL Level 3 Compliant', id: 'ZDHC-IND-2025-372', authority: 'ZDHC Gateway' }
];

const ENVIRONMENTAL_IMPACT = {
  carbonFootprint: '3.8kg',
  industryAverage: '11.2kg',
  waterUsed: '92L',
  industryWaterAvg: '2,700L',
  renewableEnergy: '85%',
  recycledContent: '0%',
  recyclability: '100%'
};

const MATERIAL_BREAKDOWN = {
  primary: { name: '100% Organic Cotton', percentage: 100, origin: 'Gujarat, India', certification: 'GOTS Certified' },
  gsm: '280 g/m²',
  micronaire: '3.5 - 4.2',
  stapleLength: '28-30 mm',
  grade: 'Premium Long Staple'
};



/* --- COMPONENTS --- */

const QrModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const isMobile = window.innerWidth <= 768;

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://polytrail-textile-dpp.vercel.app');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: isMobile ? '0.5rem' : '1rem'
    }} onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(135deg, #0f1419 0%, #1a1f2e 100%)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: isMobile ? '16px' : '24px',
          padding: isMobile ? '1.5rem 1rem' : '3rem',
          width: '100%',
          maxWidth: isMobile ? '95vw' : '900px',
          maxHeight: isMobile ? '90vh' : 'auto',
          overflowY: isMobile ? 'auto' : 'visible',
          boxShadow: '0 40px 80px -12px rgba(0, 0, 0, 0.8)',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: isMobile ? '1rem' : '1.5rem',
            right: isMobile ? '1rem' : '1.5rem',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            width: isMobile ? '32px' : '36px',
            height: isMobile ? '32px' : '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#9ca3af',
            cursor: 'pointer',
            transition: 'all 0.2s',
            zIndex: 10
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
            e.currentTarget.style.color = '#9ca3af';
          }}
        >
          <X size={isMobile ? 18 : 20} />
        </button>

        {/* Title */}
        <h2 style={{
          margin: '0 0 0.75rem 0',
          fontSize: isMobile ? '1.25rem' : '2rem',
          fontWeight: 700,
          color: 'white',
          textAlign: 'center',
          paddingRight: isMobile ? '2rem' : '0'
        }}>
          Digital Product Passport
        </h2>

        {/* Description */}
        <p style={{
          textAlign: 'center',
          color: '#9ca3af',
          fontSize: isMobile ? '0.8rem' : '1rem',
          lineHeight: 1.5,
          marginBottom: isMobile ? '1.5rem' : '2.5rem',
          maxWidth: '600px',
          margin: `0 auto ${isMobile ? '1.5rem' : '2.5rem'}`
        }}>
          {isMobile
            ? 'Scan to verify authenticity and sustainability claims.'
            : 'This product is digitally twinned and anchored to the blockchain. Scan to verify authenticity, provenance, and sustainability claims in real-time.'
          }
        </p>

        {/* Content Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '300px 1fr',
          gap: isMobile ? '1.25rem' : '3rem',
          alignItems: 'start'
        }}>
          {/* QR Code */}
          <div style={{
            background: 'white',
            padding: isMobile ? '1rem' : '1.5rem',
            borderRadius: isMobile ? '14px' : '20px',
            display: 'flex',
            justifyContent: 'center',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            margin: '0 auto',
            width: isMobile ? '100%' : 'auto',
            maxWidth: isMobile ? '200px' : '300px'
          }}>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=${isMobile ? '180' : '250'}x${isMobile ? '180' : '250'}&data=https://polytrail-textile-dpp.vercel.app`}
              alt="Product QR Code"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          {/* Info Cards & Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '1rem' : '1.5rem' }}>
            {/* Info Cards Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
              gap: isMobile ? '0.75rem' : '1rem'
            }}>
              {/* Blockchain Anchor */}
              <div style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: isMobile ? '12px' : '16px',
                padding: isMobile ? '1rem' : '1.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: isMobile ? '8px' : '12px' }}>
                  <ShieldCheck size={isMobile ? 16 : 20} style={{ color: '#10b981' }} />
                  <span style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', fontWeight: 700, color: 'white' }}>Blockchain Anchor</span>
                </div>
                <div style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: isMobile ? '0.75rem' : '0.85rem',
                  color: '#9ca3af',
                  wordBreak: 'break-all'
                }}>
                  0x4d8...1847
                </div>
              </div>

              {/* GS1 Digital Link */}
              <div style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: isMobile ? '12px' : '16px',
                padding: isMobile ? '1rem' : '1.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: isMobile ? '8px' : '12px' }}>
                  <svg width={isMobile ? 16 : 20} height={isMobile ? 16 : 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#3b82f6' }}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                  <span style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', fontWeight: 700, color: 'white' }}>GS1 Digital Link</span>
                </div>
                <div style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: isMobile ? '0.7rem' : '0.85rem',
                  color: '#9ca3af',
                  wordBreak: 'break-all'
                }}>
                  GTIN: {PRODUCT.id}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{
              display: 'flex',
              gap: isMobile ? '0.75rem' : '1rem',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={handleCopyLink}
                style={{
                  flex: isMobile ? '1 1 100%' : '1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: isMobile ? '8px' : '10px',
                  padding: isMobile ? '11px 16px' : '14px 24px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: isMobile ? '10px' : '12px',
                  color: 'white',
                  fontSize: isMobile ? '0.85rem' : '0.95rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }
                }}
              >
                <Share2 size={isMobile ? 16 : 18} />
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>

              <button
                onClick={() => window.open('https://polygonscan.com/', '_blank')}
                style={{
                  flex: isMobile ? '1 1 100%' : '1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: isMobile ? '8px' : '10px',
                  padding: isMobile ? '11px 16px' : '14px 24px',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  border: 'none',
                  borderRadius: isMobile ? '10px' : '12px',
                  color: 'white',
                  fontSize: isMobile ? '0.85rem' : '0.95rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 20px rgba(16, 185, 129, 0.4)'
                }}
                onMouseEnter={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 28px rgba(16, 185, 129, 0.5)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(16, 185, 129, 0.4)';
                  }
                }}
              >
                <ExternalLink size={isMobile ? 16 : 18} />
                <span>{isMobile ? 'Verify' : 'Verify on Blockchain'}</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const AccessRequestModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log('Access request submitted:', formData);
    setIsSubmitting(false);
    onClose();

    // You can add a success toast here
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999
    }} onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
          padding: window.innerWidth <= 768 ? '32px 24px' : '48px',
          width: window.innerWidth <= 768 ? '100%' : '520px',
          maxWidth: '90vw',
          boxShadow: '0 40px 80px -12px rgba(0, 0, 0, 0.8)',
          position: 'relative'
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#94a3b8',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            e.currentTarget.style.color = '#94a3b8';
          }}
        >
          <X size={20} />
        </button>

        {/* Title */}
        <h2 style={{
          margin: '0 0 24px 0',
          fontSize: window.innerWidth <= 768 ? '1.4rem' : '1.75rem',
          fontWeight: 700,
          color: '#fff',
          letterSpacing: '-0.02em'
        }}>
          Request Extended Access
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Full Name Field */}
          <div>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '12px',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#e2e8f0'
            }}>
              <User size={18} style={{ color: '#94a3b8' }} />
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{
                width: '100%',
                padding: '16px 20px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                fontSize: '1rem',
                color: '#fff',
                outline: 'none',
                transition: 'all 0.2s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            />
          </div>

          {/* Email Field */}
          <div>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '12px',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#e2e8f0'
            }}>
              <Mail size={18} style={{ color: '#94a3b8' }} />
              Email
            </label>
            <input
              type="email"
              placeholder="john@company.com"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={{
                width: '100%',
                padding: '16px 20px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                fontSize: '1rem',
                color: '#fff',
                outline: 'none',
                transition: 'all 0.2s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '18px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: 700,
              color: '#fff',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 24px rgba(59, 130, 246, 0.4)',
              marginTop: '8px',
              opacity: isSubmitting ? 0.7 : 1
            }}
            onMouseEnter={(e) => {
              if (!isSubmitting) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(59, 130, 246, 0.5)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(59, 130, 246, 0.4)';
            }}
          >
            <Send size={20} />
            <span>{isSubmitting ? 'Sending...' : 'Send Request'}</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
};

// Toast Notification Component
const Toast = ({ message, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '12px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(59, 130, 246, 0.2)'
      }}
    >
      <CheckCircle size={18} className="text-emerald-400" />
      <span style={{ fontSize: '14px', fontWeight: 500 }}>{message}</span>
    </motion.div>
  );
};

const Header = ({ onQrClick, onShare, onDownloadClick }) => {
  const [liveTimestamp, setLiveTimestamp] = useState(new Date());
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setLiveTimestamp(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 1000 }}>
      {/* Compact Status Bar */}
      <div style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
        borderBottom: '1px solid rgba(59, 130, 246, 0.12)',
        padding: isMobile ? '0.3rem 0' : '0.4rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: isMobile ? '0 1rem' : '0 1.5rem',
          position: 'relative'
        }}>
          {/* Left: Live Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '12px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: isMobile ? '2px 8px' : '3px 10px',
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              borderRadius: '999px'
            }}>
              <div style={{
                width: '4px',
                height: '4px',
                background: '#10b981',
                borderRadius: '50%',
                boxShadow: '0 0 6px #10b981',
                animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
              }}></div>
              <span style={{
                fontSize: '8px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#10b981',
                textTransform: 'uppercase'
              }}>LIVE</span>
            </div>

            {!isMobile && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8' }}>
                <Clock size={12} style={{ opacity: 0.7 }} />
                <span style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: '11px',
                  fontWeight: 500
                }}>
                  {liveTimestamp.toLocaleTimeString('en-GB', { hour12: false })}
                </span>
              </div>
            )}
          </div>

          {/* Right: Product ID & Location */}
          <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '16px' }}>
            {!isMobile && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '3px 10px',
                background: 'rgba(59, 130, 246, 0.08)',
                border: '1px solid rgba(59, 130, 246, 0.15)',
                borderRadius: '5px'
              }}>
                <FileText size={11} style={{ color: '#60a5fa' }} />
                <span style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: '10px',
                  color: '#e2e8f0',
                  fontWeight: 600
                }}>
                  {PRODUCT.id}
                </span>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8' }}>
              <MapPin size={10} />
              <span style={{ fontSize: isMobile ? '9px' : '10px', fontWeight: 500 }}>
                {SUPPLY_CHAIN[SUPPLY_CHAIN.length - 1].location}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header - Compact Professional Design */}
      <div style={{
        background: 'rgba(8, 10, 15, 0.95)',
        backdropFilter: 'blur(24px) saturate(180%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
        position: 'relative'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: isMobile ? 'wrap' : 'nowrap',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: isMobile ? '0.5rem 1rem' : '0.75rem 1.5rem',
          gap: isMobile ? '0.75rem' : '2rem',
          position: 'relative'
        }}>
          {/* LEFT: Polytrail Brand */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '8px' : '16px',
            flex: isMobile ? '1 1 100%' : '0 0 auto'
          }}>
            {/* Main Logo Block */}
            <div style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: isMobile ? '8px' : '12px',
              padding: isMobile ? '4px 10px 4px 4px' : '6px 14px 6px 6px',
              background: 'rgba(255, 255, 255, 0.02)',
              borderRadius: isMobile ? '10px' : '12px',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              {/* Logo Icon */}
              <div style={{
                position: 'relative',
                width: isMobile ? '36px' : '42px',
                height: isMobile ? '36px' : '42px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                borderRadius: isMobile ? '8px' : '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(16, 185, 129, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Leaf size={isMobile ? 18 : 22} color="#000" strokeWidth={2.5} />
              </div>

              {/* Brand Text */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2px'
              }}>
                <h1 style={{
                  fontFamily: '"SF Pro Display", "Inter", -apple-system, system-ui, sans-serif',
                  fontSize: isMobile ? '1.1rem' : '1.3rem',
                  fontWeight: 800,
                  color: '#fff',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  margin: 0
                }}>
                  Polytrail
                </h1>
                <div style={{
                  fontSize: isMobile ? '0.5rem' : '0.6rem',
                  fontWeight: 600,
                  color: '#64748b',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase'
                }}>
                  DIGITAL PASSPORT
                </div>
              </div>
            </div>

            {/* Powered By Aeiforo - Compact Badge */}
            {!isMobile && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '8px'
              }}>
                <div style={{
                  width: '6px',
                  height: '6px',
                  background: '#10b981',
                  borderRadius: '50%',
                  boxShadow: '0 0 8px #10b981'
                }}></div>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1px'
                }}>
                  <span style={{
                    fontSize: '0.55rem',
                    fontWeight: 600,
                    color: '#64748b',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    lineHeight: 1
                  }}>
                    POWERED BY
                  </span>
                  <span style={{
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: '#10b981',
                    letterSpacing: '0.05em',
                    lineHeight: 1
                  }}>
                    AEIFORO
                  </span>
                </div>
                <ShieldCheck size={16} style={{ color: '#10b981' }} strokeWidth={2.5} />
              </div>
            )}
          </div>

          {/* CENTER: Action Buttons */}
          <div style={{
            flex: isMobile ? '0 0 auto' : 1,
            display: 'flex',
            justifyContent: isMobile ? 'flex-start' : 'center',
            alignItems: 'center',
            gap: isMobile ? '6px' : '8px',
            order: isMobile ? 3 : 2
          }}>
            {!isMobile && (
              <>
                <button
                  style={{
                    padding: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '10px',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.color = '#94a3b8';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                  title="3D View"
                >
                  <Box size={18} strokeWidth={2} />
                </button>

                <button
                  onClick={onQrClick}
                  style={{
                    padding: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '10px',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.color = '#94a3b8';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                  title="QR Code"
                >
                  <QrCode size={18} strokeWidth={2} />
                </button>

                <button
                  onClick={onShare}
                  style={{
                    padding: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '10px',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.color = '#94a3b8';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                  title="Share"
                >
                  <Share2 size={18} strokeWidth={2} />
                </button>

                <div style={{
                  width: '1px',
                  height: '24px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  margin: '0 8px'
                }}></div>
              </>
            )}

            <button
              onClick={onDownloadClick}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: isMobile ? '6px' : '10px',
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                color: '#fff',
                padding: isMobile ? '8px 14px' : '10px 20px',
                borderRadius: isMobile ? '8px' : '10px',
                fontSize: isMobile ? '12px' : '13px',
                fontWeight: 700,
                letterSpacing: '0.01em',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 16px rgba(37, 99, 235, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
              }}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(37, 99, 235, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                }
              }}
            >
              <Download size={isMobile ? 14 : 16} strokeWidth={2.5} />
              <span>{isMobile ? 'Download' : 'Download'}</span>
            </button>

            {isMobile && (
              <>
                <button
                  onClick={onQrClick}
                  style={{
                    padding: '8px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '8px',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  title="QR Code"
                >
                  <QrCode size={16} strokeWidth={2} />
                </button>

                <button
                  onClick={onShare}
                  style={{
                    padding: '8px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '8px',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  title="Share"
                >
                  <Share2 size={16} strokeWidth={2} />
                </button>
              </>
            )}
          </div>


        </div>
      </div>
    </header>
  );
};

const Hero = () => {
  // Stagger variants for the left panel content
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="hero-dashboard-section container">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="hero-dashboard-card w-full"
      >
        {/* LEFT PANEL */}
        <motion.div
          className="hero-left-panel"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-bold">
              <ShieldCheck size={14} /> VERIFIED PASSPORT
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> ACTIVE
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-6">
            <h1 className="display-title" style={{
              fontSize: '4.5rem',
              lineHeight: '1',
              marginBottom: '2rem',
              fontWeight: 800,
              letterSpacing: '-0.04em'
            }}>
              Premium<br />Cotton Knit
            </h1>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '1.1rem',
                color: '#94a3b8'
              }}>
                <div style={{
                  width: '6px',
                  height: '6px',
                  background: '#10b981',
                  borderRadius: '50%',
                  flexShrink: 0
                }}></div>
                <span>{PRODUCT.fabric} - GOTS Certified</span>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '1.1rem',
                color: '#94a3b8'
              }}>
                <div style={{
                  width: '6px',
                  height: '6px',
                  background: '#3b82f6',
                  borderRadius: '50%',
                  flexShrink: 0
                }}></div>
                <span>Made in India | {PRODUCT.weight}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{
                padding: '10px 20px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
              }}>
                100% ORGANIC
              </span>
              <span style={{
                padding: '10px 20px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
              }}>
                MADE IN INDIA
              </span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="tags-row">
            <span className="tag-chip">GOTS Certified</span>
            <span className="tag-chip">Zero Waste</span>
            <span className="tag-chip">Natural Dyes</span>
          </motion.div>

          <motion.div variants={itemVariants} className="info-cards-grid">
            <div className="info-card-small">
              <div className="flex items-center gap-2 mb-2 text-muted text-sm font-semibold">
                <ShieldCheck size={16} className="text-blue-400" /> Compliance Status
              </div>
              <div className="text-sm">Verified (Lvl 3)</div>
            </div>
            <div className="info-card-small">
              <div className="flex items-center gap-2 mb-2 text-muted text-sm font-semibold">
                <FileText size={16} className="text-purple-400" /> Product ID
              </div>
              <div className="font-mono text-sm">{PRODUCT.id}</div>
              <div className="text-xs text-muted">Blockchain Verified</div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="status-bar-large" style={{
            background: 'rgba(16, 185, 129, 0.05)',
            border: '1px solid rgba(16, 185, 129, 0.1)',
            padding: '1.5rem',
            borderRadius: '16px'
          }}>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold mb-2">
              <Activity size={14} /> STATUS
            </div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white">Active</span>
                <span className="text-xs text-slate-400">In distribution • Mumbai, India</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT PANEL (IMAGE) */}
        <div className="hero-right-panel">
          <div className="product-image-container">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="image-overlay overlay-top-right"
              style={{ background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)', color: 'black', padding: '6px 14px', borderRadius: '100px', fontWeight: 800, fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px', zIndex: 10 }}
            >
              <Star size={14} fill="black" /> PREMIUM
            </motion.div>

            <img
              src={PRODUCT.image}
              alt="Product 3D Render"
              className="animate-float"
            />

            <div className="overlay-bottom" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', padding: '15px' }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                style={{ background: 'rgba(15, 19, 28, 0.8)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold mb-1">
                  <Zap size={12} className="text-yellow-400" /> TEMP
                </div>
                <div className="font-bold text-white text-sm">24°C</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                style={{ background: 'rgba(15, 19, 28, 0.8)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold mb-1">
                  <Droplets size={12} className="text-blue-400" /> HUMID
                </div>
                <div className="font-bold text-white text-sm">42%</div>
              </motion.div>
            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

const MetricCard = ({ icon: Icon, value, label, subtext, color = "white", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="metric-card"
    >
      <div className="flex-between w-full" style={{ marginBottom: '2rem' }}>
        <div className="icon-box">
          <Icon size={24} style={{ color }} />
        </div>
        <ArrowRight size={20} className="text-muted" style={{ transform: 'rotate(-45deg)' }} />
      </div>
      <div>
        <div className="display-text" style={{ fontSize: '2.5rem', fontWeight: 500, lineHeight: 1, marginBottom: '0.5rem' }}>{value}</div>
        <div className="text-label">{label}</div>
        <div className="text-label" style={{ textTransform: 'none', opacity: 0.7, marginTop: '0.5rem' }}>{subtext}</div>
      </div>
    </motion.div>
  );
};

const TimelineItem = ({ data, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="timeline-item"
    >
      <div className="timeline-dot" />
      <div className="timeline-card">
        <div>
          <div className="text-label" style={{ color: 'var(--accent-success)' }}>Step 0{data.step}</div>
          <h3 className="text-value" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{data.title}</h3>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>{data.desc}</p>
        </div>
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
          <div className="badge outline">
            <MapPin className="icon-sm" /> {data.location}
          </div>
          <div className="text-label" style={{ marginTop: '0.5rem' }}>{data.date}</div>
        </div>
      </div>
    </motion.div>
  );
};

const CertCard = ({ title, id, authority }) => (
  <div className="flex items-center gap-4 padding-md" style={{ padding: '1rem', border: '1px solid var(--border-subtle)', borderRadius: '12px', background: 'var(--bg-surface)' }}>
    <div style={{ padding: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '6px' }}>
      <Award size={20} style={{ color: 'var(--accent-info)' }} />
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 500, fontSize: '0.95rem' }}>{title}</div>
      <div className="text-label" style={{ fontSize: '0.7rem', marginBottom: '2px' }}>{id}</div>
      {authority && <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '2px' }}>Issued by: {authority}</div>}
    </div>
    <Check size={16} style={{ marginLeft: 'auto', color: 'var(--accent-success)' }} />
  </div>
);

function App() {
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isAccessRequestOpen, setIsAccessRequestOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleShare = async () => {
    const shareData = {
      title: `${PRODUCT.name} - Digital Product Passport`,
      text: `View the verified Digital Product Passport for ${PRODUCT.name}`,
      url: window.location.href
    };

    try {
      // Check if Web Share API is available (mobile devices)
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: Copy to clipboard
        await navigator.clipboard.writeText(window.location.href);
        setToastMessage('Link copied to clipboard!');
        setShowToast(true);
      }
    } catch (err) {
      // If share was cancelled or failed, try clipboard as fallback
      if (err.name !== 'AbortError') {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setToastMessage('Link copied to clipboard!');
          setShowToast(true);
        } catch (clipboardErr) {
          console.error('Share failed:', clipboardErr);
          setToastMessage('Unable to share');
          setShowToast(true);
        }
      }
    }
  };

  return (
    <div>
      <Header
        onQrClick={() => setIsQrOpen(true)}
        onShare={handleShare}
        onDownloadClick={() => setIsAccessRequestOpen(true)}
      />
      <AnimatePresence>
        {isQrOpen && <QrModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />}
        {isAccessRequestOpen && <AccessRequestModal isOpen={isAccessRequestOpen} onClose={() => setIsAccessRequestOpen(false)} />}
        <Toast message={toastMessage} isVisible={showToast} onClose={() => setShowToast(false)} />
      </AnimatePresence>
      <Hero />

      {/* METRICS SECTION */}
      <section className="container" style={{ padding: '0 5vw 6rem' }}> {/* Reduced top padding because Hero has plenty */}
        <div className="flex-between mb-12" style={{ marginBottom: '3rem' }}>
          <div>
            <h2 className="section-title">Environmental Impact</h2>
            <p className="text-muted">Verified by ISO 14040 Lifecycle Assessment</p>
          </div>
        </div>

        <div className="grid grid-3">
          <MetricCard
            icon={Leaf}
            value={ENVIRONMENTAL_IMPACT.carbonFootprint}
            label="Carbon Footprint"
            subtext={`CO2e (Industry Avg ${ENVIRONMENTAL_IMPACT.industryAverage})`}
            color="#34d399"
            delay={0}
          />
          <MetricCard
            icon={Droplets}
            value={ENVIRONMENTAL_IMPACT.waterUsed}
            label="Water Consumed"
            subtext={`Saved ${parseInt(ENVIRONMENTAL_IMPACT.industryWaterAvg) - parseInt(ENVIRONMENTAL_IMPACT.waterUsed)}L vs Industry Avg`}
            color="#60a5fa"
            delay={0.1}
          />
          <MetricCard
            icon={Zap}
            value={ENVIRONMENTAL_IMPACT.renewableEnergy}
            label="Renewable Energy"
            subtext="Solar & Wind at Manufacturing Sites"
            color="#fbbf24"
            delay={0.2}
          />
        </div>
      </section>

      {/* SUPPLY CHAIN SECTION */}
      <section style={{ padding: '6rem 0', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container grid grid-2">
          <div style={{ position: 'sticky', top: '100px', alignSelf: 'start' }}>
            <h2 className="section-title">Traceability Journey</h2>
            <p className="text-lead" style={{ marginBottom: '2rem' }}>
              Complete transparency across India's textile supply chain.
              From organic cotton farms in Gujarat to manufacturing hubs in Karnataka,
              every step is verified with blockchain technology ensuring fair trade and sustainable practices.
            </p>

            <div className="metric-card" style={{ padding: '1.5rem', minHeight: 'auto' }}>
              <div className="text-label">Total Distance Traveled</div>
              <div className="text-value" style={{ fontSize: '2rem', margin: '0.5rem 0' }}>2,480 km</div>
              <div className="text-muted" style={{ fontSize: '0.85rem' }}>Optimized domestic route (Road/Rail)</div>
            </div>
          </div>

          <div className="timeline-track">
            {SUPPLY_CHAIN.map((step, idx) => (
              <TimelineItem key={step.step} data={step} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* MATERIALS & CERTS */}
      <section className="container" style={{ padding: '6rem 5vw' }}>
        <div className="grid grid-2">

          <div className="glass-panel">
            <h3 className="section-title">Material DNA</h3>
            <div className="flex items-center gap-8" style={{ marginBottom: '2rem' }}>
              <div className="circular-chart">
                <svg className="circular-svg" viewBox="0 0 36 36">
                  <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="circle-progress" strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div className="absolute inset-0 flex-center font-mono text-xl font-bold" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  100%
                </div>
              </div>
              <div>
                <div className="text-value">{MATERIAL_BREAKDOWN.primary.name}</div>
                <div className="text-muted" style={{ margin: '0.5rem 0 1rem' }}>{MATERIAL_BREAKDOWN.grade} • {MATERIAL_BREAKDOWN.primary.origin}</div>
                <span className="badge outline">{MATERIAL_BREAKDOWN.primary.certification}</span>
              </div>
            </div>

            <div className="grid grid-2" style={{ gap: '1rem' }}>
              <div style={{ background: 'var(--bg-surface-elevated)', padding: '1rem', borderRadius: '8px' }}>
                <div className="text-label">Weight (GSM)</div>
                <div className="font-mono">{MATERIAL_BREAKDOWN.gsm}</div>
              </div>
              <div style={{ background: 'var(--bg-surface-elevated)', padding: '1rem', borderRadius: '8px' }}>
                <div className="text-label">Micronaire</div>
                <div className="font-mono">{MATERIAL_BREAKDOWN.micronaire}</div>
              </div>
              <div style={{ background: 'var(--bg-surface-elevated)', padding: '1rem', borderRadius: '8px' }}>
                <div className="text-label">Staple Length</div>
                <div className="font-mono">{MATERIAL_BREAKDOWN.stapleLength}</div>
              </div>
              <div style={{ background: 'var(--bg-surface-elevated)', padding: '1rem', borderRadius: '8px' }}>
                <div className="text-label">Recyclability</div>
                <div className="font-mono">{ENVIRONMENTAL_IMPACT.recyclability}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="metric-card h-full">
              <h3 className="section-title">Verified Standards</h3>
              <div className="flex flex-col gap-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <CertCard key={idx} title={cert.title} id={cert.id} authority={cert.authority} />
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PRODUCT CARE & CIRCULARITY SECTION */}
      <section className="container" style={{ padding: '0 5vw 6rem' }}>
        <div className="flex-between mb-12" style={{ marginBottom: '3rem' }}>
          <div>
            <h2 className="section-title">Care & Circularity</h2>
            <p className="text-muted">Designed for longevity and closed-loop recycling</p>
          </div>
        </div>

        <div className="grid grid-2" style={{ gap: '2rem' }}>
          {/* Care Instructions */}
          <div className="glass-panel">
            <h3 className="text-value" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shirt size={20} className="text-blue-400" /> Maintenance Guide
            </h3>

            <div className="grid grid-2" style={{ gap: '1rem' }}>
              <div style={{ background: 'var(--bg-surface-elevated)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '6px' }}>
                  <Thermometer size={20} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-label">Wash Temp</div>
                  <div className="font-mono text-sm text-balance">30°C / Cold</div>
                </div>
              </div>

              <div style={{ background: 'var(--bg-surface-elevated)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '6px' }}>
                  <Wind size={20} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-label">Drying</div>
                  <div className="font-mono text-sm text-balance">Line Dry</div>
                </div>
              </div>
            </div>

            <p className="text-muted mt-4" style={{ fontSize: '0.85rem', marginTop: '1.5rem' }}>
              Washing at 30°C instead of 40°C saves up to 40% energy and preserves fabric integrity.
            </p>
          </div>

          {/* End of Life */}
          <div className="glass-panel">
            <h3 className="text-value" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Recycle size={20} className="text-emerald-400" /> End of Life
            </h3>

            <div className="flex flex-col gap-3">
              <div style={{ padding: '1rem', border: '1px solid var(--border-subtle)', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.05)', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <Scissors size={18} className="text-emerald-400 mt-1" />
                <div>
                  <div className="font-bold text-sm text-balance">Repair Program Active</div>
                  <div className="text-xs text-muted mt-1 text-balance">Free structural repairs for the first 2 years by our service partners in India.</div>
                </div>
              </div>

              <div style={{ padding: '1rem', border: '1px solid var(--border-subtle)', borderRadius: '8px', background: 'var(--bg-surface-elevated)', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div className="circular-chart" style={{ width: '40px', height: '40px' }}>
                  <svg className="circular-svg" viewBox="0 0 36 36">
                    <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="circle-progress" strokeDasharray="95, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <div className="absolute inset-0" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 'bold' }}>
                    95%
                  </div>
                </div>
                <div>
                  <div className="font-bold text-sm text-balance">Recyclability Index</div>
                  <div className="text-xs text-muted mt-1 text-balance">Eligible for Polytrail's take-back loop. 100% natural fibers allow for mechanical recycling.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="blockchain-footer" style={{ padding: '8rem 0 6rem', textAlign: 'center' }}>
        <div className="container flex flex-col items-center">

          {/* Polygon Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '8px 20px',
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '100px',
            marginBottom: '3rem',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <ShieldCheck size={16} color="#10b981" />
            <span style={{ fontSize: '0.9rem', fontWeight: 500, color: '#ecfdf5' }}>Anchored on Polygon Mainnet</span>
          </div>

          <h2 style={{
            fontSize: '3rem',
            fontWeight: 800,
            marginBottom: '4rem',
            color: 'white',
            letterSpacing: '-0.03em'
          }}>Authenticity Guaranteed</h2>

          <div className="flex flex-col gap-4 w-full max-w-lg">
            {/* Passport ID Pill */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1.25rem 2rem',
              background: 'rgba(5, 5, 5, 0.6)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', color: '#9ca3af', fontWeight: 700 }}>PASSPORT ID</span>
              <div className="flex items-center gap-4">
                <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', fontSize: '1rem', color: '#e5e7eb', letterSpacing: '0.05em' }}>0x4d8...1847</span>
                <ExternalLink size={16} className="text-muted hover:text-white transition-colors cursor-pointer" />
              </div>
            </div>

            {/* TX Hash Pill */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1.25rem 2rem',
              background: 'rgba(5, 5, 5, 0.6)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', color: '#9ca3af', fontWeight: 700 }}>TX HASH</span>
              <div className="flex items-center gap-4">
                <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', fontSize: '1rem', color: '#e5e7eb', letterSpacing: '0.05em' }}>0x7f9...2b4c</span>
                <ExternalLink size={16} className="text-muted hover:text-white transition-colors cursor-pointer" />
              </div>
            </div>

            {/* Verification Date */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1.25rem 2rem',
              background: 'rgba(5, 5, 5, 0.6)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', color: '#9ca3af', fontWeight: 700 }}>VERIFIED ON</span>
              <div className="flex items-center gap-4">
                <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', fontSize: '1rem', color: '#e5e7eb', letterSpacing: '0.05em' }}>Jan 25, 2025</span>
                <ShieldCheck size={16} className="text-emerald-400" />
              </div>
            </div>
          </div>

          <div style={{ marginTop: '6rem', fontSize: '0.85rem', color: '#4b5563', letterSpacing: '0.02em' }}>
            © 2025 Aeiforo Digital Passport. Powered by Polytrail Protocol.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
