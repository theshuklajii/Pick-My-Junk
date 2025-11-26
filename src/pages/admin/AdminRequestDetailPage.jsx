import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getRequestDetails } from '../../api/adminApi.js';

function AdminRequestDetailPage() {
  const { id } = useParams();
  const [request, setRequest] = useState({});

  useEffect(() => {
    getRequestDetails(id).then((data) => setRequest(data.request));
  }, [id]);

  return (
    <div className="fade-in">
      <h2>Request Details</h2>
      <p>ID: {request.id}</p>
      <p>Status: {request.status}</p>
    </div>
  );
}

export default AdminRequestDetailPage;