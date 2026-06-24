import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, CheckCircle2, Clock, MapPin, Coffee, Phone, Mail, User } from 'lucide-react';
import { rooms } from '../data';

// Helper dates computed at module load time (pure relative to render phase)
const TODAY_DATE = new Date().toISOString().split('T')[0];
const TOMORROW_DATE = new Date(new Date().getTime() + 86400000).toISOString().split('T')[0];

export default function BookingModal({ isOpen, onClose, initialType = 'room', initialData = {} }) {
  const [activeTab, setActiveTab] = useState(initialType);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confCode, setConfCode] = useState('');
  


  // Form State - Room Booking
  const [roomData, setRoomData] = useState(() => ({
    checkIn: initialData.checkIn || TODAY_DATE,
    checkOut: initialData.checkOut || TOMORROW_DATE,
    guests: initialData.guests ? String(initialData.guests) : '1',
    roomType: initialData.roomName || initialData.roomType || rooms[0]?.name || '',
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  }));

  // Form State - Dining Booking
  const [diningData, setDiningData] = useState(() => ({
    date: initialData.date || TODAY_DATE,
    timeSlot: initialData.timeSlot || '7:00 PM',
    guests: initialData.guests ? String(initialData.guests) : '2',
    location: initialData.location || 'Oceanview Patio',
    fullName: '',
    email: '',
    phone: '',
    dietaryRequests: ''
  }));

  const [errors, setErrors] = useState({});

  // Generate confirmation code
  const generateConfirmation = () => {
    const num = Math.floor(1000 + Math.random() * 9000);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const char = chars[Math.floor(Math.random() * chars.length)];
    return `GH-${num}-${char}`;
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    // Basic phone validation (digits and optional + or -)
    return /^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$/im.test(phone.replace(/\s/g, ''));
  };

  const handleRoomSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!roomData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!roomData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(roomData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!roomData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(roomData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    const checkInDate = new Date(roomData.checkIn);
    const checkOutDate = new Date(roomData.checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkInDate < today) {
      newErrors.checkIn = 'Arrival date cannot be in the past';
    }
    if (checkOutDate <= checkInDate) {
      newErrors.checkOut = 'Departure must be after arrival';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setConfCode(generateConfirmation());
    setIsSubmitted(true);
  };

  const handleDiningSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!diningData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!diningData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(diningData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!diningData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(diningData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    const resDate = new Date(diningData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (resDate < today) {
      newErrors.date = 'Reservation date cannot be in the past';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setConfCode(generateConfirmation());
    setIsSubmitted(true);
  };

  if (!isOpen) return null;

  // Selected room details (if available) for the dynamic image/price
  const selectedRoomDetails = rooms.find(r => r.name === roomData.roomType);

  return (
    <AnimatePresence>
      <div 
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
        }}
      >
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(28, 28, 26, 0.4)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          style={{
            position: 'relative',
            background: '#ffffff',
            width: '100%',
            maxWidth: '950px',
            minHeight: '620px',
            maxHeight: '90vh',
            display: 'flex',
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.15)',
            zIndex: 1001,
            overflow: 'hidden',
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              zIndex: 10,
              color: 'var(--text-primary)',
              background: '#ffffff',
              borderRadius: '50%',
              width: '2.5rem',
              height: '2.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              transition: 'var(--transition-smooth)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'rotate(90deg)';
              e.currentTarget.style.background = 'var(--bg-dark)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'rotate(0deg)';
              e.currentTarget.style.background = '#ffffff';
            }}
          >
            <X size={18} />
          </button>

          {/* Left Panel: Aesthetic visual side (Desktop only) */}
          <div className="modal-left-panel" style={{
            flex: '0 0 38%',
            position: 'relative',
            background: '#1c1c1a',
            color: '#ffffff',
            padding: '3rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden'
          }}>
            {/* Background Images with AnimatePresence */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: activeTab === 'room' 
                    ? `url(${selectedRoomDetails?.image || '/images/hotel_hero_lobby_1775747601778.png'})`
                    : 'url(/images/dining.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'background-image 0.5s ease',
                  opacity: 0.45,
                }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, rgba(28,28,26,0.1) 0%, rgba(28,28,26,0.85) 100%)'
              }} />
            </div>

            {/* Top Text Content */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span style={{ 
                fontSize: '0.65rem', 
                letterSpacing: '3px', 
                textTransform: 'uppercase', 
                color: 'var(--gold-light)',
                fontWeight: 500,
                display: 'block',
                marginBottom: '1rem'
              }}>
                Grand Horizon Resort
              </span>
              <h3 style={{ 
                fontFamily: 'var(--font-heading)', 
                fontSize: '1.75rem', 
                lineHeight: 1.3,
                fontWeight: 400,
                color: '#ffffff'
              }}>
                {activeTab === 'room' ? 'Your Sanctuary of Light' : 'Culinary Masterpieces'}
              </h3>
            </div>

            {/* Bottom Info Content */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              {activeTab === 'room' ? (
                <div>
                  {selectedRoomDetails ? (
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--gold-light)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.25rem' }}>
                        Selected Accommodations
                      </div>
                      <div style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', marginBottom: '0.75rem' }}>
                        {selectedRoomDetails.name}
                      </div>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#e0ded9', marginBottom: '1.5rem' }}>
                        <span>{selectedRoomDetails.size}</span>
                        <span>•</span>
                        <span>Up to {selectedRoomDetails.capacity} Guests</span>
                      </div>
                      <div style={{ fontSize: '1.35rem', color: '#ffffff', fontWeight: 500, borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '0.75rem' }}>
                        ₹{selectedRoomDetails.price.toLocaleString("en-IN")} <span style={{ fontSize: '0.8rem', fontWeight: 300, color: '#e0ded9' }}>/ night</span>
                      </div>
                    </div>
                  ) : (
                    <p style={{ fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.7, color: '#e0ded9' }}>
                      Experience luxury rooms designed to breathe, crafted with natural elements and bathed in warm sunlight.
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--gold-light)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.25rem' }}>
                    Fine Dining Experiences
                  </div>
                  <div style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', marginBottom: '0.75rem' }}>
                    The Horizon Room
                  </div>
                  <p style={{ fontSize: '0.85rem', fontWeight: 300, lineHeight: 1.7, color: '#e0ded9', marginBottom: '0' }}>
                    Gastronomy meets coastal elegance. Enjoy a curated seasonal menu overlooking the waters.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Form section */}
          <div style={{
            flex: '1 1 62%',
            padding: '3.5rem 3rem 3rem 3rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            background: '#ffffff',
          }}>
            {!isSubmitted ? (
              <>
                {/* Modal Title and Tabs */}
                <div style={{ marginBottom: '2.5rem' }}>
                  <h2 style={{ 
                    fontFamily: 'var(--font-heading)', 
                    fontSize: '1.75rem', 
                    color: 'var(--text-primary)',
                    marginBottom: '1.5rem',
                    fontWeight: 400
                  }}>
                    Book Your Experience
                  </h2>

                  {/* Tabs */}
                  <div style={{ 
                    display: 'flex', 
                    borderBottom: '1px solid var(--border-subtle)', 
                    gap: '2rem' 
                  }}>
                    <button 
                      type="button"
                      onClick={() => { setActiveTab('room'); setErrors({}); }}
                      style={{
                        paddingBottom: '0.75rem',
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        fontWeight: 600,
                        color: activeTab === 'room' ? 'var(--text-primary)' : 'var(--text-muted)',
                        position: 'relative',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      Accommodations
                      {activeTab === 'room' && (
                        <motion.div 
                          layoutId="activeTabIndicator" 
                          style={{
                            position: 'absolute',
                            bottom: -1,
                            left: 0,
                            right: 0,
                            height: 2,
                            background: 'var(--gold-primary)'
                          }}
                        />
                      )}
                    </button>

                    <button 
                      type="button"
                      onClick={() => { setActiveTab('dining'); setErrors({}); }}
                      style={{
                        paddingBottom: '0.75rem',
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        fontWeight: 600,
                        color: activeTab === 'dining' ? 'var(--text-primary)' : 'var(--text-muted)',
                        position: 'relative',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      Dining Reservation
                      {activeTab === 'dining' && (
                        <motion.div 
                          layoutId="activeTabIndicator" 
                          style={{
                            position: 'absolute',
                            bottom: -1,
                            left: 0,
                            right: 0,
                            height: 2,
                            background: 'var(--gold-primary)'
                          }}
                        />
                      )}
                    </button>
                  </div>
                </div>

                {/* Form Panels */}
                <div style={{ flexGrow: 1 }}>
                  {activeTab === 'room' ? (
                    /* Room Booking Form */
                    <form onSubmit={handleRoomSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="input-group">
                          <label className="input-label" htmlFor="checkIn">Arrival Date</label>
                          <input 
                            type="date" 
                            id="checkIn"
                            className="premium-input"
                            value={roomData.checkIn}
                            onChange={(e) => setRoomData({ ...roomData, checkIn: e.target.value })}
                            min={TODAY_DATE}
                          />
                          {errors.checkIn && <span style={{ color: '#c45a4b', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.checkIn}</span>}
                        </div>
                        <div className="input-group">
                          <label className="input-label" htmlFor="checkOut">Departure Date</label>
                          <input 
                            type="date" 
                            id="checkOut"
                            className="premium-input"
                            value={roomData.checkOut}
                            onChange={(e) => setRoomData({ ...roomData, checkOut: e.target.value })}
                            min={roomData.checkIn || TODAY_DATE}
                          />
                          {errors.checkOut && <span style={{ color: '#c45a4b', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.checkOut}</span>}
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem' }}>
                        <div className="input-group">
                          <label className="input-label" htmlFor="roomType">Accommodation Type</label>
                          <select 
                            id="roomType"
                            className="premium-input"
                            value={roomData.roomType}
                            onChange={(e) => setRoomData({ ...roomData, roomType: e.target.value })}
                          >
                            {rooms.map(room => (
                              <option key={room.id} value={room.name}>{room.name} (₹{room.price.toLocaleString("en-IN")})</option>
                            ))}
                          </select>
                        </div>
                        <div className="input-group">
                          <label className="input-label" htmlFor="roomGuests">Guests</label>
                          <select 
                            id="roomGuests"
                            className="premium-input"
                            value={roomData.guests}
                            onChange={(e) => setRoomData({ ...roomData, guests: e.target.value })}
                          >
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5">5 Guests</option>
                            <option value="6">6+ Guests</option>
                          </select>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem' }}>
                        <div className="input-group">
                          <label className="input-label" htmlFor="roomFullName">Full Name</label>
                          <div style={{ position: 'relative' }}>
                            <input 
                              type="text" 
                              id="roomFullName"
                              placeholder="Sophia Loren"
                              className="premium-input"
                              value={roomData.fullName}
                              onChange={(e) => setRoomData({ ...roomData, fullName: e.target.value })}
                            />
                            {errors.fullName && <span style={{ color: '#c45a4b', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.fullName}</span>}
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                          <div className="input-group">
                            <label className="input-label" htmlFor="roomEmail">Email Address</label>
                            <input 
                              type="email" 
                              id="roomEmail"
                              placeholder="sophia@example.com"
                              className="premium-input"
                              value={roomData.email}
                              onChange={(e) => setRoomData({ ...roomData, email: e.target.value })}
                            />
                            {errors.email && <span style={{ color: '#c45a4b', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.email}</span>}
                          </div>
                          <div className="input-group">
                            <label className="input-label" htmlFor="roomPhone">Phone Number</label>
                            <input 
                              type="tel" 
                              id="roomPhone"
                              placeholder="+1 (555) 123-4567"
                              className="premium-input"
                              value={roomData.phone}
                              onChange={(e) => setRoomData({ ...roomData, phone: e.target.value })}
                            />
                            {errors.phone && <span style={{ color: '#c45a4b', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.phone}</span>}
                          </div>
                        </div>

                        <div className="input-group">
                          <label className="input-label" htmlFor="roomSpecialRequests">Special Requests</label>
                          <textarea 
                            id="roomSpecialRequests"
                            placeholder="Allergies, high-floor suite, airport pickup, early arrival, etc."
                            rows="2"
                            className="premium-input"
                            style={{ resize: 'none', fontFamily: 'inherit', lineHeight: 1.6 }}
                            value={roomData.specialRequests}
                            onChange={(e) => setRoomData({ ...roomData, specialRequests: e.target.value })}
                          />
                        </div>
                      </div>

                      <div style={{ marginTop: '1.5rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1.25rem' }}>
                          Confirm Accommodation Booking
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* Dining Booking Form */
                    <form onSubmit={handleDiningSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="input-group">
                          <label className="input-label" htmlFor="diningDate">Reservation Date</label>
                          <input 
                            type="date" 
                            id="diningDate"
                            className="premium-input"
                            value={diningData.date}
                            onChange={(e) => setDiningData({ ...diningData, date: e.target.value })}
                            min={TODAY_DATE}
                          />
                          {errors.date && <span style={{ color: '#c45a4b', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.date}</span>}
                        </div>
                        <div className="input-group">
                          <label className="input-label" htmlFor="diningTime">Time Slot</label>
                          <select 
                            id="diningTime"
                            className="premium-input"
                            value={diningData.timeSlot}
                            onChange={(e) => setDiningData({ ...diningData, timeSlot: e.target.value })}
                          >
                            <option value="12:00 PM">12:00 PM (Lunch)</option>
                            <option value="1:30 PM">1:30 PM (Lunch)</option>
                            <option value="6:00 PM">6:00 PM (Sunset Dinner)</option>
                            <option value="7:00 PM">7:00 PM (Prime Dinner)</option>
                            <option value="8:00 PM">8:00 PM (Prime Dinner)</option>
                            <option value="9:15 PM">9:15 PM (Late Dinner)</option>
                          </select>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="input-group">
                          <label className="input-label" htmlFor="diningGuests">Guests</label>
                          <select 
                            id="diningGuests"
                            className="premium-input"
                            value={diningData.guests}
                            onChange={(e) => setDiningData({ ...diningData, guests: e.target.value })}
                          >
                            <option value="1">1 Person</option>
                            <option value="2">2 People</option>
                            <option value="3">3 People</option>
                            <option value="4">4 People</option>
                            <option value="5">5 People</option>
                            <option value="6">6 People</option>
                            <option value="8">8+ People</option>
                          </select>
                        </div>
                        <div className="input-group">
                          <label className="input-label" htmlFor="diningLocation">Preferred Seating</label>
                          <select 
                            id="diningLocation"
                            className="premium-input"
                            value={diningData.location}
                            onChange={(e) => setDiningData({ ...diningData, location: e.target.value })}
                          >
                            <option value="Oceanview Patio">Oceanview Patio (Outdoor)</option>
                            <option value="Horizon Room Inner Circle">Horizon Room Inner Circle (Indoor)</option>
                            <option value="Sunset Lounge Bar">Sunset Lounge Bar (High-top)</option>
                          </select>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem' }}>
                        <div className="input-group">
                          <label className="input-label" htmlFor="diningFullName">Full Name</label>
                          <input 
                            type="text" 
                            id="diningFullName"
                            placeholder="Marcus Aurelius"
                            className="premium-input"
                            value={diningData.fullName}
                            onChange={(e) => setDiningData({ ...diningData, fullName: e.target.value })}
                          />
                          {errors.fullName && <span style={{ color: '#c45a4b', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.fullName}</span>}
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                          <div className="input-group">
                            <label className="input-label" htmlFor="diningEmail">Email Address</label>
                            <input 
                              type="email" 
                              id="diningEmail"
                              placeholder="marcus@empire.com"
                              className="premium-input"
                              value={diningData.email}
                              onChange={(e) => setDiningData({ ...diningData, email: e.target.value })}
                            />
                            {errors.email && <span style={{ color: '#c45a4b', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.email}</span>}
                          </div>
                          <div className="input-group">
                            <label className="input-label" htmlFor="diningPhone">Phone Number</label>
                            <input 
                              type="tel" 
                              id="diningPhone"
                              placeholder="+1 (555) 987-6543"
                              className="premium-input"
                              value={diningData.phone}
                              onChange={(e) => setDiningData({ ...diningData, phone: e.target.value })}
                            />
                            {errors.phone && <span style={{ color: '#c45a4b', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.phone}</span>}
                          </div>
                        </div>

                        <div className="input-group">
                          <label className="input-label" htmlFor="diningRequests">Dietary Restrictions & Requests</label>
                          <textarea 
                            id="diningRequests"
                            placeholder="Vegetarian, nut allergy, celebrating an anniversary, preferred window seat, etc."
                            rows="2"
                            className="premium-input"
                            style={{ resize: 'none', fontFamily: 'inherit', lineHeight: 1.6 }}
                            value={diningData.dietaryRequests}
                            onChange={(e) => setDiningData({ ...diningData, dietaryRequests: e.target.value })}
                          />
                        </div>
                      </div>

                      <div style={{ marginTop: '1.5rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1.25rem' }}>
                          Confirm Table Reservation
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </>
            ) : (
              /* Success confirmation Screen */
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  height: '100%',
                  gap: '1.5rem',
                  padding: '2rem 1rem'
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.1, stiffness: 200, damping: 15 }}
                  style={{ color: 'var(--gold-primary)' }}
                >
                  <CheckCircle2 size={64} strokeWidth={1} />
                </motion.div>

                <div>
                  <h3 style={{ 
                    fontFamily: 'var(--font-heading)', 
                    fontSize: '2rem', 
                    color: 'var(--text-primary)', 
                    marginBottom: '0.5rem',
                    fontWeight: 400
                  }}>
                    Reservation Confirmed
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 300 }}>
                    We look forward to welcoming you to Grand Horizon.
                  </p>
                </div>

                {/* Booking Code */}
                <div style={{
                  background: 'var(--bg-dark)',
                  padding: '1.25rem 2.5rem',
                  border: '1px solid var(--border-subtle)',
                  margin: '0.5rem 0',
                }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.25rem' }}>
                    Confirmation Code
                  </div>
                  <div style={{ 
                    fontFamily: 'monospace', 
                    fontSize: '1.5rem', 
                    fontWeight: 600, 
                    color: 'var(--text-primary)',
                    letterSpacing: '1px'
                  }}>
                    {confCode}
                  </div>
                </div>

                {/* Reservation Summary */}
                <div style={{
                  width: '100%',
                  maxWidth: '450px',
                  textAlign: 'left',
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '1.5rem',
                  marginTop: '0.5rem',
                  fontSize: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  color: 'var(--text-secondary)'
                }}>
                  {activeTab === 'room' ? (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Guest Name:</span>
                        <span>{roomData.fullName}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Accommodation:</span>
                        <span>{roomData.roomType}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Dates:</span>
                        <span>{roomData.checkIn} to {roomData.checkOut}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Guests:</span>
                        <span>{roomData.guests} Guest(s)</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Guest Name:</span>
                        <span>{diningData.fullName}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Seating Location:</span>
                        <span>{diningData.location}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Date & Time:</span>
                        <span>{diningData.date} at {diningData.timeSlot}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Table Size:</span>
                        <span>{diningData.guests} Guest(s)</span>
                      </div>
                    </>
                  )}
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', maxWidth: '350px', lineHeight: 1.6, fontWeight: 300, marginTop: '0.5rem' }}>
                  A confirmation email with detailed check-in directions and contact information has been sent to your inbox.
                </p>

                <button 
                  onClick={onClose} 
                  className="btn btn-outline" 
                  style={{ padding: '1rem 3rem', marginTop: '1rem', width: '100%', maxWidth: '300px' }}
                >
                  Return to Site
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      <style>{`
        .modal-left-panel {
          display: none !important;
        }
        @media (min-width: 900px) {
          .modal-left-panel {
            display: flex !important;
          }
        }
      `}</style>
    </AnimatePresence>
  );
}
