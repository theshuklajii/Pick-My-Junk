import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRequest } from '../../api/userApi.js';
import Button from '../../components/common/Button.jsx';
import '../../styles/components/forms.css';

function NewRequestPage() {
  const [formData, setFormData] = useState({ name: '', category: '', description: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createRequest(formData);
    navigate('/requests');
  };

  return (
    <div className="fade-in" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2>New Request</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Item Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="form-input"
            required
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="form-input"
            required
          />
        </div>
        <div className="form-group">
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="form-input"
            rows="4"
            required
          />
        </div>
        <Button type="submit">Submit Request</Button>
      </form>
    </div>
  );
}

export default NewRequestPage;