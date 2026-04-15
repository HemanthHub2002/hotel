import React from 'react';
import { motion } from 'framer-motion';

export default function Experiences() {
  return (
    <section id="experiences" className="section-padding" style={{ background: 'var(--bg-dark)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '5rem', maxWidth: '700px', margin: '0 auto 5rem auto' }}>
           <span style={{ 
              color: 'var(--text-secondary)', 
              textTransform: 'uppercase', 
              letterSpacing: '2px',
              fontSize: '0.75rem',
              fontWeight: 500,
              display: 'block',
              marginBottom: '1rem'
            }}>
              Curated Moments
            </span>
          <h2 className="heading-lg">Unforgettable <br/><span style={{ fontStyle: 'italic', color: 'var(--gold-primary)' }}>Experiences</span></h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontWeight: 300, lineHeight: 1.8 }}>
            Beyond the comfort of your suite, Grand Horizon offers a suite of bespoke activities designed to connect you deeply with our pristine coastal environment.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ position: 'relative' }}
        >
          <img 
            src="/images/experience.png" 
            alt="Private Cabana Beach Club" 
            style={{ width: '100%', height: '600px', objectFit: 'cover' }} 
          />
          
          <div style={{
            position: 'absolute',
            bottom: '-3rem',
            right: '5%',
            background: '#fff',
            padding: '3rem',
            maxWidth: '500px',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-subtle)'
          }}>
            <h3 className="heading-sm" style={{ marginBottom: '1rem', color: 'var(--gold-primary)' }}>Private Beach Club</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontWeight: 300, fontSize: '0.95rem' }}>
              Reserve your exclusive cabana on our pristine white sand beach. Enjoy dedicated attendant service, chilled champagne, and the uninterrupted rhythm of the waves.
            </p>
            <a href="#" style={{ color: 'var(--text-primary)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '1px', fontWeight: 500, borderBottom: '1px solid currentColor', paddingBottom: '4px' }}>
              View All Experiences
            </a>
          </div>
        </motion.div>

        <div style={{ paddingBottom: '3rem' }} /> {/* Spacer */}

      </div>
    </section>
  );
}
