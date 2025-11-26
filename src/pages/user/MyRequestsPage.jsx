import { useEffect, useState } from 'react';
import { getUserRequests } from '../../api/userApi.js';
import SkeletonTableRow from '../../components/common/SkeletonTableRow.jsx';
import '../../styles/components/dashboard.css';

function MyRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserRequests().then((data) => {
      setRequests(data.requests);
      setLoading(false);
    });
  }, []);

  return (
    <div className="fade-in">
      <h2>My Requests</h2>
      {loading ? (
        Array(3).fill().map((_, i) => <SkeletonTableRow key={i} />)
      ) : (
        requests.map((req) => (
          <div key={req.id} className="table-row">
            <span>Request {req.id}</span>
            <span>Status: Pending</span>
          </div>
        ))
      )}
    </div>
  );
}

export default MyRequestsPage;