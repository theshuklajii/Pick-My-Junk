import { useEffect, useState } from 'react';
import ListingGrid from '../../components/listings/ListingGrid.jsx';
import { mockListings } from '../../data/mockListings.js';
import '../../styles/components/dashboard.css';

function UserDashboard() {
  const [listings, setListings] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, sold: 0 });

  useEffect(() => {
    setTimeout(() => {
      setListings(mockListings);
      setStats({ total: mockListings.length, pending: mockListings.filter(l => l.status === 'pending').length, sold: mockListings.filter(l => l.status === 'sold').length });
    }, 500);
  }, []);

  return (
    <div className="fade-in">
      <h2>My Dashboard</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="stat-card">
          <div className="stat-number">{stats.total}</div>
          <p>Total Listings</p>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.pending}</div>
          <p>Pending</p>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.sold}</div>
          <p>Sold</p>
        </div>
      </div>
      <h3>My Listings</h3>
      <ListingGrid listings={listings} />
    </div>
  );
}

export default UserDashboard;