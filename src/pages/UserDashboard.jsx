import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import Spinner from '../components/common/Spinner';
import { Link } from 'react-router-dom';

// Reusable card component
const StatCard = ({ title, value, icon, color }) => (
  <div style={{
    background: '#fff',
    padding: '20px',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'transform 0.3s',
    cursor: 'pointer'
  }}
  onMouseEnter={e => e.currentTarget.style.transform='translateY(-8px)'}
  onMouseLeave={e => e.currentTarget.style.transform='translateY(0)'}
  >
    <div>
      <div style={{ fontSize: '14px', fontWeight: 600, color: '#555', textTransform: 'uppercase' }}>{title}</div>
      <div style={{ fontSize: '36px', fontWeight: 'bold', color }}>{value}</div>
    </div>
    <div style={{ fontSize: '28px', opacity: 0.2 }}>{icon}</div>
  </div>
);

const TicketIcon = () => "🎟️";
const OpenTicketIcon = () => "✅";

const UserDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user || !user.id) {
        setLoading(false);
        return;
      }
      try {
        const bookingsRes = await api.get(`/bookings/user/${user.id}`);
        const enrichedBookings = await Promise.all(
          bookingsRes.data.map(async booking => {
            const eventRes = await api.get(`/events/${booking.event.id}`);
            return { ...booking, event: eventRes.data };
          })
        );
        setBookings(enrichedBookings);
      } catch (err) {
        console.error(err);
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user]);

  if (loading) return <Spinner />;
  if (error) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>{error}</div>;

  const totalTickets = bookings.length;
  const openTickets = bookings.filter(b => b.status === 'BOOKED').length;

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh', padding: '30px' }}>
      {/* Header */}
      <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#222' }}>Dashboard</h1>
          <p style={{ fontSize: '16px', color: '#555' }}>Welcome back, {user ? user.sub : 'Guest'}!</p>
        </div>
        <Link to="/" style={{
          padding: '12px 20px',
          backgroundColor: '#4f46e5',
          color: '#fff',
          borderRadius: '12px',
          textDecoration: 'none',
          fontWeight: '600'
        }}>Book New Ticket</Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
        <StatCard title="Total Tickets" value={totalTickets} icon={<TicketIcon />} color="#3b82f6" />
        <StatCard title="Open Tickets" value={openTickets} icon={<OpenTicketIcon />} color="#10b981" />
      </div>

      {/* Booking History */}
      <div style={{ background: '#fff', borderRadius: '16px', padding: '30px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#222', marginBottom: '20px' }}>Booking History</h2>
        {bookings.length > 0 ? (
          <div style={{ display: 'grid', gap: '20px' }}>
            {bookings.map(booking => (
              <div key={booking.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px 20px',
                borderRadius: '12px',
                background: '#f9f9f9',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={e => e.currentTarget.style.background='#f0f0f0'}
              onMouseLeave={e => e.currentTarget.style.background='#f9f9f9'}
              >
                <div>
                  <div style={{ fontWeight: '600', fontSize: '18px', color: '#222' }}>{booking.event.title}</div>
                  <div style={{ fontSize: '14px', color: '#555' }}>🗓️ {new Date(booking.event.dateTime).toLocaleString()}</div>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    backgroundColor: booking.status === 'BOOKED' ? '#d1fae5' : '#fee2e2',
                    color: booking.status === 'BOOKED' ? '#065f46' : '#b91c1c'
                  }}>{booking.status}</span>
                  <Link to={`/book/${booking.event.id}`} style={{
                    padding: '8px 14px',
                    backgroundColor: '#8b5cf6',
                    color: '#fff',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '12px'
                  }}>Book Again</Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#555' }}>
            <p>You haven't booked any events yet.</p>
            <Link to="/" style={{
              marginTop: '16px',
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#4f46e5',
              color: '#fff',
              borderRadius: '12px',
              textDecoration: 'none',
              fontWeight: '600'
            }}>Explore Events</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
