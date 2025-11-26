import { useEffect, useState } from 'react';
import { mockListings } from '../../data/mockListings.js';
import '../../styles/components/dashboard.css';

function AdminDashboard() {
  const [stats, setStats] = useState({ totalRequests: 0, totalUsers: 0 });

  useEffect(() => {
    setTimeout(() => {
      setStats({ totalRequests: mockListings.length, totalUsers: 10 }); // Mock stats
    }, 500);
  }, []);

  return (
    <div className="fade-in">
      <h2>Admin Dashboard</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div className="stat-card">
          <div className="stat-number">{stats.totalRequests}</div>
          <p>Total Requests</p>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.totalUsers}</div>
          <p>Total Users</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;