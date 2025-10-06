import React from 'react';

const events = [
  { id: 1, name: 'Avengers: Endgame', date: '25 Sep 2025', tickets: 120 },
  { id: 2, name: 'Inception', date: '30 Sep 2025', tickets: 80 },
  { id: 3, name: 'Interstellar', date: '5 Oct 2025', tickets: 100 },
];

const AdminDashboard = () => {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map(event => (
          <div key={event.id} className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold">{event.name}</h2>
            <p className="text-gray-500">Date: {event.date}</p>
            <p className="text-gray-500">Available Tickets: {event.tickets}</p>
            <button className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
              Edit Event
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
