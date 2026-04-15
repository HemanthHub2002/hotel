import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Wellness() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock treatment data
  const treatments = [
    {
      name: 'Oceanic Stone Massage',
      duration: '90 min',
      price: '₹12,000',
      description: 'A deeply relaxing journey utilizing heated coastal stones and warm, nutrient-rich kelp oil to melt away deep-seated tension.'
    },
    {
      name: 'Somatic Floral Facial',
      duration: '60 min',
      price: '₹8,500',
      description: 'Designed to rejuvenate sun-kissed skin. Using raw organic botanicals and crushed pearl extracts to restore your natural luminous glow.'
    },
    {
      name: 'Detoxifying Mud Wrap',
      duration: '75 min',
      price: '₹10,500',
      description: 'A full-body exfoliation followed by a warm, mineral-rich coastal mud wrap, drawing out impurities and leaving the skin silky smooth.'
    },
    {
      name: 'Couples Nirvana Ritual',
      duration: '120 min',
      price: '₹22,000',
      description: 'An immersive bonding experience in our private ocean-view pavilion. Includes a dual massage, aromatherapy bath, and complimentary champagne.'
    }
  ];

  return (
    <section id="spa" className="section-padding" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '5rem', alignItems: 'center' }}>
          
          {/* Image Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ position: 'relative', width: '500px' }}
          >
            <div style={{ 
              position: 'absolute', 
              inset: '-1.5rem', 
              background: 'var(--bg-surface-light)', 
              zIndex: 0,
              boxShadow: 'var(--shadow-sm)'
            }} />
            <img 
              src="/images/wellness.png" 
              alt="Serene Spa Room" 
              style={{ width: '100%', height: '700px', objectFit: 'cover', position: 'relative', zIndex: 1 }} 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ paddingLeft: '2rem' }}
          >
            <span style={{ 
              color: 'var(--text-secondary)', 
              textTransform: 'uppercase', 
              letterSpacing: '2px',
              fontSize: '0.75rem',
              fontWeight: 500,
              display: 'block',
              marginBottom: '1rem'
            }}>
              Rejuvenation
            </span>
            <h2 className="heading-lg" style={{ marginBottom: '2rem' }}>Sanctuary of <br /><span style={{ fontStyle: 'italic', color: 'var(--gold-primary)' }}>Wellness</span></h2>
            
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: 300, lineHeight: 1.8 }}>
              Restore balance to your body and mind at the <i>Grand Horizon Spa</i>. 
              Our holistic approach to wellness is inspired by the therapeutic properties of the neighboring ocean.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontWeight: 300, lineHeight: 1.8 }}>
              Indulge in personalized massage therapies, rejuvenating somatic facials, and guided meditation sessions in our serene, sun-drenched pavilions. Everything is designed to wash away the stress of the outside world.
            </p>

            <ul style={{ marginBottom: '3rem', display: 'grid', gap: '1rem' }}>
              {['Holistic Massage Therapies', 'Thermal Mineral Pools', 'Yoga & Somatic Movement', 'Organic Botanical Facials'].map(item => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-primary)', fontWeight: 300 }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gold-primary)' }} />
                  {item}
                </li>
              ))}
            </ul>

            <button 
              className="btn btn-outline" 
              onClick={() => setIsModalOpen(true)}
            >
              Explore Treatments
            </button>
          </motion.div>

        </div>
      </div>

      {/* Spa Menu Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(255, 255, 255, 0.9)',
              zIndex: 100,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '2rem',
              backdropFilter: 'blur(10px)'
            }}
          >
            <motion.div
               initial={{ scale: 0.95, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.95, opacity: 0, y: 20 }}
               transition={{ duration: 0.4 }}
               style={{
                 background: '#fff',
                 maxWidth: '800px', width: '100%',
                 boxShadow: 'var(--shadow-md)',
                 position: 'relative',
                 maxHeight: '90vh',
                 overflowY: 'auto'
               }}
            >
              {/* Close Button top-right corner */}
              <button 
                onClick={() => setIsModalOpen(false)}
                style={{
                  position: 'absolute', top: '1.5rem', right: '1.5rem',
                  background: 'var(--bg-surface-light)',
                  color: 'var(--text-primary)', borderRadius: '50%',
                  width: '40px', height: '40px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 10,
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                ✕
              </button>

              <div style={{ padding: '4rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                  <span style={{ color: 'var(--gold-primary)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.75rem', fontWeight: 500 }}>Menu</span>
                  <h2 className="heading-md" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>Signature Treatments</h2>
                  <p style={{ color: 'var(--text-secondary)', fontWeight: 300, maxWidth: '500px', margin: '0 auto' }}>Allow our master therapists to guide you into a state of profound peace and restoration.</p>
                </div>

                <div style={{ display: 'grid', gap: '3rem' }}>
                  {treatments.map((treatment, index) => (
                    <div key={index} style={{ borderBottom: index !== treatments.length - 1 ? '1px solid var(--border-subtle)' : 'none', paddingBottom: index !== treatments.length - 1 ? '3rem' : 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
                        <h4 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 500, fontFamily: 'var(--font-heading)' }}>
                          {treatment.name}
                        </h4>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginRight: '1rem' }}>{treatment.duration}</span>
                          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{treatment.price}</span>
                        </div>
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.8, fontSize: '0.95rem', maxWidth: '600px' }}>
                        {treatment.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '4rem', paddingTop: '3rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <button className="btn btn-primary" onClick={() => setIsModalOpen(false)}>Close Menu</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
