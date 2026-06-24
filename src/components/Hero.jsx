import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users } from 'lucide-react';

// Helper dates computed at module load time (pure relative to render phase)
const TODAY_DATE = new Date().toISOString().split('T')[0];
const TOMORROW_DATE = new Date(new Date().getTime() + 86400000).toISOString().split('T')[0];

export default function Hero({ onOpenBooking }) {
  // Helper variables for clean default dates
  const today = TODAY_DATE;
  const tomorrow = TOMORROW_DATE;
  
  const [arrival, setArrival] = useState(today);
  const [departure, setDeparture] = useState(tomorrow);
  const [guests, setGuests] = useState('1');

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      
      {/* Background Image & Overlay */}
      <div 
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url(/images/hero_light.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          zIndex: 0
        }}
      >
        <div 
          style={{
            position: 'absolute', inset: 0,
            backgroundColor: 'rgba(255, 255, 255, 0.6)'
          }}
        />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10, paddingTop: '8rem', paddingBottom: '4rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span style={{ 
              color: 'var(--text-secondary)', 
              textTransform: 'uppercase', 
              letterSpacing: '4px',
              fontSize: '0.75rem',
              fontWeight: 500,
              display: 'block',
              marginBottom: '2rem'
            }}>
              A Sanctuary of Light
            </span>
            
            <h1 className="heading-xl" style={{ marginBottom: '2rem', color: 'var(--text-primary)' }}>
              Welcome to <br />
              <span style={{ fontStyle: 'italic', color: 'var(--gold-primary)' }}>Grand Horizon</span>
            </h1>
            
            <p style={{ 
              color: 'var(--text-secondary)', 
              fontSize: '1.25rem',
              maxWidth: '550px',
              margin: '0 auto 4rem auto',
              lineHeight: 1.8,
              fontWeight: 300
            }}>
              Discover coastal minimalism. Experience spaces designed to breathe, 
              crafted with natural elements and bathed in sunlight.
            </p>
          </motion.div>

          {/* Booking Widget - Sleek Horizontal Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            style={{
              background: '#ffffff',
              padding: '0.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
              width: '100%',
              maxWidth: '900px',
              margin: '0 auto'
            }}
          >
            <div style={{ flex: '1 1 200px', padding: '0.75rem 1.5rem', borderRight: '1px solid var(--border-subtle)' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.5rem' }}>
                Arrival
              </label>
              <input 
                type="date" 
                value={arrival} 
                onChange={(e) => setArrival(e.target.value)}
                min={today}
                style={{ width: '100%', border: 'none', background: 'transparent', color: 'var(--text-primary)', outline: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '1rem' }} 
              />
            </div>
            
            <div style={{ flex: '1 1 200px', padding: '0.75rem 1.5rem', borderRight: '1px solid var(--border-subtle)' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.5rem' }}>
                Departure
              </label>
              <input 
                type="date" 
                value={departure} 
                onChange={(e) => setDeparture(e.target.value)}
                min={arrival || today}
                style={{ width: '100%', border: 'none', background: 'transparent', color: 'var(--text-primary)', outline: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '1rem' }} 
              />
            </div>

            <div style={{ flex: '1 1 150px', padding: '0.75rem 1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.5rem' }}>
                Guests
              </label>
              <select 
                className="premium-input custom-select" 
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                style={{ width: '100%', border: 'none', background: 'transparent', color: 'var(--text-primary)', outline: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '1rem', appearance: 'none' }}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>

            <div style={{ flex: '0 0 auto', paddingLeft: '0.5rem' }}>
              <button 
                onClick={() => onOpenBooking('room', { checkIn: arrival, checkOut: departure, guests: parseInt(guests) })}
                className="btn btn-primary" 
                style={{ padding: '1.25rem 2.5rem', height: '100%' }}
              >
                Book Now
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
