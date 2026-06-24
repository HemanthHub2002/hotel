import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoomGallery from './components/RoomGallery';
import Dining from './components/Dining';
import Wellness from './components/Wellness';
import Experiences from './components/Experiences';
import BookingModal from './components/BookingModal';
import './App.css';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState('room');
  const [bookingData, setBookingData] = useState({});

  const openBookingModal = (type = 'room', data = {}) => {
    setBookingType(type);
    setBookingData(data);
    setIsBookingOpen(true);
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-dark)', minHeight: '100vh', width: '100%' }}>
      <Navbar onOpenBooking={openBookingModal} />
      <Hero onOpenBooking={openBookingModal} />
      <RoomGallery onOpenBooking={openBookingModal} />
      <Dining onOpenBooking={openBookingModal} />
      <Wellness />
      <Experiences />

      {isBookingOpen && (
        <BookingModal 
          isOpen={isBookingOpen} 
          onClose={() => setIsBookingOpen(false)} 
          initialType={bookingType} 
          initialData={bookingData} 
        />
      )}
      
      {/* Light Theme Minimalist Footer */}
      <footer style={{ 
        borderTop: '1px solid var(--border-subtle)', 
        padding: '6rem 5% 2rem 5%', 
        background: 'var(--bg-surface-light)'
      }}>
        <div className="container flex-between" style={{ flexWrap: 'wrap', gap: '3rem', alignItems: 'flex-start' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '1rem', letterSpacing: '2px' }}>
              GRAND HORIZON
            </h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '300px', fontWeight: 300, lineHeight: 1.8 }}>
              Elevating the standard of luxury hospitality on the coast. 
              Escape to a world of refined elegance and unparalleled tranquility.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Contact</h4>
              <ul style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                <li>+1 (800) 123-4567</li>
                <li>reservations@grandhorizon.com</li>
                <li>123 Coastal Drive, CA 90210</li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Legal</h4>
              <ul style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div style={{ 
          textAlign: 'center', 
          paddingTop: '3rem', 
          marginTop: '3rem', 
          borderTop: '1px solid var(--border-subtle)',
          color: 'var(--text-muted)',
          fontSize: '0.85rem'
        }}>
          &copy; {new Date().getFullYear()} Grand Horizon Resort. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
