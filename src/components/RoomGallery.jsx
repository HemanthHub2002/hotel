import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { rooms } from '../data';
import { Maximize2, Users, Square } from 'lucide-react';

export default function RoomGallery({ onOpenBooking }) {
  const [filter, setFilter] = useState('All');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [visibleCount, setVisibleCount] = useState(2);

  const categories = ['All', 'Deluxe', 'Suite', 'Penthouse'];
  
  const handleFilterChange = (cat) => {
    setFilter(cat);
    setVisibleCount(2); // Reset to 2 whenever filter changes
  };

  const filteredRooms = filter === 'All' 
    ? rooms 
    : rooms.filter(room => room.category === filter);

  const displayedRooms = filteredRooms.slice(0, visibleCount);

  return (
    <section id="rooms" className="section-padding" style={{ backgroundColor: 'var(--bg-dark)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 className="heading-lg">Exquisite Accommodations</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto 0 auto', fontWeight: 300 }}>
            Retreat to your private sanctuary. Each space is meticulously designed to provide 
            an atmosphere of restive elegance and supreme comfort.
          </p>
        </div>

        {/* Filters */}
        <div className="flex-center" style={{ gap: '1rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={filter === cat ? 'btn btn-primary' : 'btn btn-outline'}
              style={{
                padding: '0.8rem 2rem',
                minWidth: '120px'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid-cols-2" style={{ gap: '3rem' }}>
          <AnimatePresence>
            {displayedRooms.map(room => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                key={room.id}
                className="room-card"
                style={{
                  background: 'var(--bg-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'box-shadow 0.4s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}
              >
                {/* Image Section First in Light minimal theme */}
                <div style={{ position: 'relative', height: '350px', overflow: 'hidden' }}>
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      transition: 'transform 0.8s ease'
                    }} 
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '1.5rem',
                    right: '1.5rem',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(4px)',
                    padding: '0.5rem 1.25rem',
                    color: 'var(--text-primary)',
                    fontWeight: 500,
                    fontSize: '0.85rem',
                    letterSpacing: '1px'
                  }}>
                    ₹{room.price.toLocaleString("en-IN")} / night
                  </div>
                </div>

                {/* Content Section Below */}
                <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3 className="heading-sm" style={{ margin: 0, marginBottom: '1.5rem' }}>{room.name}</h3>

                  <div className="flex-center" style={{ gap: '2rem', color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem', justifyContent: 'flex-start' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Users size={16} strokeWidth={1.5} /> Up to {room.capacity}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Square size={16} strokeWidth={1.5} /> {room.size}
                    </span>
                  </div>

                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2.5rem', flexGrow: 1, fontWeight: 300, lineHeight: 1.8 }}>
                    {room.description}
                  </p>

                  <div className="flex-between" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem' }}>
                    <button 
                      onClick={() => setSelectedRoom(room)}
                      style={{ 
                        color: 'var(--gold-primary)', 
                        textTransform: 'uppercase', 
                        fontSize: '0.75rem', 
                        fontWeight: 500,
                        letterSpacing: '2px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        cursor: 'pointer',
                        background: 'none',
                        border: 'none',
                        padding: 0
                      }}
                    >
                       Explore <Maximize2 size={14} />
                    </button>
                    <button onClick={() => onOpenBooking('room', { roomName: room.name, guests: room.capacity })} className="btn btn-outline" style={{ padding: '0.6rem 1.5rem' }}>
                      Reserve 
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* View More Button */}
        {visibleCount < filteredRooms.length && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
            <button 
              className="btn btn-outline"
              onClick={() => setVisibleCount(filteredRooms.length)}
              style={{ padding: '1.25rem 4rem' }}
            >
              View All Accommodations
            </button>
          </div>
        )}

      </div>

      {/* Basic modal for selected room inline */}
      <AnimatePresence>
        {selectedRoom && (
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
               initial={{ scale: 0.95, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.95, opacity: 0 }}
               transition={{ duration: 0.4 }}
               style={{
                 background: '#fff',
                 maxWidth: '900px', width: '100%',
                 boxShadow: 'var(--shadow-md)',
                 position: 'relative',
                 maxHeight: '95vh',
                 overflowY: 'auto'
               }}
            >
              <button 
                onClick={() => setSelectedRoom(null)}
                style={{
                  position: 'absolute', top: '1.5rem', right: '1.5rem',
                  background: 'rgba(255, 255, 255, 0.9)',
                  color: 'var(--text-primary)', borderRadius: '50%',
                  width: '40px', height: '40px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 10,
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                ✕
              </button>
              
              <div style={{ height: '450px' }}>
                <img src={selectedRoom.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              
              <div style={{ padding: '4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <span style={{ color: 'var(--gold-primary)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.75rem', fontWeight: 500 }}>{selectedRoom.category}</span>
                    <h2 className="heading-md" style={{ marginTop: '0.5rem', marginBottom: 0 }}>{selectedRoom.name}</h2>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '2rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>₹{selectedRoom.price.toLocaleString("en-IN")}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>per night</div>
                  </div>
                </div>
                
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '3rem', lineHeight: 1.8, fontWeight: 300 }}>
                  {selectedRoom.description}
                </p>

                <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem', fontWeight: 500 }}>Signature Amenities</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '4rem' }}>
                  {selectedRoom.amenities.map(amenity => (
                    <span key={amenity} style={{
                      background: 'var(--bg-surface-light)',
                      padding: '0.5rem 1.25rem',
                      color: 'var(--text-secondary)',
                      fontSize: '0.85rem',
                      border: '1px solid var(--border-color)'
                    }}>
                       {amenity}
                    </span>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
                  <button onClick={() => { onOpenBooking('room', { roomName: selectedRoom.name, guests: selectedRoom.capacity }); setSelectedRoom(null); }} className="btn btn-primary" style={{ padding: '1.25rem 4rem', fontSize: '0.85rem' }}>Finalize Reservation</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
