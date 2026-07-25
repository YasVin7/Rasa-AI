import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminApprovalQueue = () => {
  const [pending, setPending] = useState([]);

  const fetchPending = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/submissions/pending');
      setPending(res.data);
    } catch (err) {
      console.error('Error fetching pending recipes:', err);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/submissions/approve/${id}`);
      fetchPending();
    } catch (err) {
      console.error('Failed to approve:', err);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/submissions/reject/${id}`);
      fetchPending();
    } catch (err) {
      console.error('Failed to reject:', err);
    }
  };

  return (
    <div className="admin-queue" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>🛡️ Admin Recipe Approval Queue ({pending.length})</h2>
      {pending.length === 0 ? (
        <p>No pending approvals at the moment!</p>
      ) : (
        pending.map(item => (
          <div key={item._id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', marginBottom: '15px' }}>
            <h3>{item.title}</h3>
            <p><strong>Submitted by:</strong> {item.submittedBy}</p>
            <p><strong>Ingredients:</strong> {item.ingredients.join(', ')}</p>
            <p><strong>Instructions:</strong> {item.instructions}</p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button 
                onClick={() => handleApprove(item._id)} 
                style={{ padding: '8px 16px', backgroundColor: '#28a745', color: '#fff', border: 'none', cursor: 'pointer' }}
              >
                ✅ Approve & Publish
              </button>
              <button 
                onClick={() => handleReject(item._id)} 
                style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: '#fff', border: 'none', cursor: 'pointer' }}
              >
                ❌ Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminApprovalQueue;