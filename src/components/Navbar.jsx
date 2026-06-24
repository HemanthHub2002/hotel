import React, { useState, useEffect } from 'react';
import { Menu, X, Hotel } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accommodations', href: '#rooms' },
    { name: 'Dining', href: '#dining' },
    { name: 'Wellness', href: '#spa' },
    { name: 'Experiences', href: '#experiences' },
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 50,
          transition: 'all 0.5s ease',
          background: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(20px)' : 'none',
          padding: isScrolled ? '1rem 0' : '2.5rem 0',
          borderBottom: isScrolled ? '1px solid rgba(0,0,0,0.05)' : '1px solid transparent',
          boxShadow: isScrolled ? 'var(--shadow-sm)' : 'none'
        }}
      >
        <div className="container flex-between">
          <div className="logo flex-center" style={{ gap: '0.75rem', cursor: 'pointer' }}>
            <span style={{ 
              fontFamily: 'var(--font-heading)', 
              fontSize: '1.5rem', 
              fontWeight: 500,
              letterSpacing: '2px',
              color: 'var(--text-primary)'
            }}>
              GRAND HORIZON
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="desktop-nav" style={{ display: 'none' }}>
            <ul className="flex-center" style={{ gap: '3rem' }}>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} style={{ 
                    fontSize: '0.75rem', 
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontWeight: 500,
                    color: 'var(--text-secondary)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions flex-center" style={{ gap: '1.5rem' }}>
            <button onClick={() => onOpenBooking('room')} className="btn btn-primary" style={{ display: 'none', padding: '0.8rem 2rem' }}>Reserve</button>
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              style={{ color: 'var(--text-primary)' }}
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav { display: block !important; }
          .nav-actions button:last-child { display: none !important; }
          .nav-actions .btn-primary { display: inline-flex !important; }
        }
      `}</style>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.2, 0, 0, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '450px',
              background: '#fff',
              zIndex: 100,
              padding: '3rem 2rem',
              boxShadow: '-10px 0 40px rgba(0,0,0,0.1)',
            }}
          >
            <div className="flex-between" style={{ marginBottom: '4rem' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: 'var(--text-primary)', letterSpacing: '2px' }}>MENU</span>
              <button onClick={() => setIsMobileMenuOpen(false)} style={{ color: 'var(--text-secondary)' }}>
                <X size={28} strokeWidth={1.5} />
              </button>
            </div>
            
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {navLinks.map((link) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <a href={link.href} onClick={() => setIsMobileMenuOpen(false)} style={{ 
                    fontSize: '2rem', 
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--text-primary)'
                  }}>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            
            <div style={{ marginTop: '5rem' }}>
              <button onClick={() => { setIsMobileMenuOpen(false); onOpenBooking('room'); }} className="btn btn-primary" style={{ width: '100%', padding: '1.25rem' }}>Reserve Your Stay</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Backdrop */}
      <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMobileMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(255,255,255,0.7)',
            backdropFilter: 'blur(5px)',
            zIndex: 90
          }}
        />
      )}
      </AnimatePresence>
    </>
  );
}
