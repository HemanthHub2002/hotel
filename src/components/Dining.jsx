import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dining({ onOpenBooking }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    {
      name: 'Pan-Seared Hokkaido Scallops',
      price: '₹4,500',
      description: 'Served with a delicate cauliflower purée, micro-cilantro, and a light citrus saffron foam.',
      image: '/images/food_scallops_1775749259634.png'
    },
    {
      name: 'Chilean Sea Bass',
      price: '₹6,800',
      description: 'Miso-glazed and roasted to perfection, accompanied by wild asparagus and a yuzu butter reduction.',
      image: '/images/food_seabass_1775749279156.png'
    },
    {
      name: 'Wagyu Beef Medallion',
      price: '₹12,500',
      description: 'Grade A5 Wagyu served alongside charred seasonal vegetables, finished with a deeply savory dark truffle au jus.',
      image: '/images/food_wagyu_1775749311322.png'
    },
    {
      name: 'Deconstructed Lemon Tart',
      price: '₹2,800',
      description: 'A modern take on a classic. Meyer lemon curd, toasted meringue drops, and butter cookie crumble garnished with edible flora.',
      image: '/images/food_dessert_1775749294089.png'
    }
  ];

  return (
    <section id="dining" className="section-padding" style={{ background: 'var(--bg-surface-light)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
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
              Culinary Artistry
            </span>
            <h2 className="heading-lg" style={{ marginBottom: '2rem' }}>Ocean View <br /><span style={{ fontStyle: 'italic', color: 'var(--gold-primary)' }}>Dining</span></h2>
            
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: 300, lineHeight: 1.8 }}>
              Experience the pinnacle of coastal cuisine at our signature restaurant, <i>Lumina</i>. 
              Our executive chefs curate seasonal, locally-sourced menus that celebrate the rich bounty of the sea and surrounding farmlands.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '4rem', fontWeight: 300, lineHeight: 1.8 }}>
              Whether you are enjoying a sunlit breakfast with panoramic ocean views or a sophisticated candlelit dinner, every dish is an exploration of delicate flavors and modern minimalist presentation.
            </p>

            <button 
              className="btn btn-primary"
              onClick={() => setIsMenuOpen(true)}
            >
              Discover Menus
            </button>
          </motion.div>

          {/* Image Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ position: 'relative' }}
          >
            <div style={{ 
              position: 'absolute', 
              inset: '-1.5rem', 
              background: '#fff', 
              zIndex: 0,
              boxShadow: 'var(--shadow-sm)'
            }} />
            <img 
              src="/images/dining.png" 
              alt="Luxury Fine Dining" 
              style={{ width: '100%', height: '600px', objectFit: 'cover', position: 'relative', zIndex: 1 }} 
            />
          </motion.div>

        </div>
      </div>

      {/* Dining Menu Modal */}
      <AnimatePresence>
        {isMenuOpen && (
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
                 maxWidth: '1000px', width: '100%',
                 boxShadow: 'var(--shadow-md)',
                 position: 'relative',
                 maxHeight: '90vh',
                 overflowY: 'auto'
               }}
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsMenuOpen(false)}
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
                  <span style={{ color: 'var(--gold-primary)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.75rem', fontWeight: 500 }}>Lumina Signature</span>
                  <h2 className="heading-md" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>Seasonal Tasting Menu</h2>
                  <p style={{ color: 'var(--text-secondary)', fontWeight: 300, maxWidth: '500px', margin: '0 auto' }}>An immersive culinary journey celebrating the finest local coastal ingredients.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>
                  {menuItems.map((item, index) => (
                    <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      <div style={{ height: '300px', overflow: 'hidden', background: 'var(--bg-surface-light)' }}>
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.75rem' }}>
                          <h4 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', fontWeight: 500, fontFamily: 'var(--font-heading)' }}>
                            {item.name}
                          </h4>
                          <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{item.price}</span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.7, fontSize: '0.9rem' }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <button onClick={() => onOpenBooking('dining')} className="btn btn-outline" style={{ padding: '1.25rem 4rem' }}>Reserve a Table</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
