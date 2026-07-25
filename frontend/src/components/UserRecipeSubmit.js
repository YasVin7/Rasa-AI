import React, { useState } from 'react';
import axios from 'axios';
import './UserRecipeSubmit.css';

const UserRecipeSubmit = ({ currentUser }) => {
  const [formData, setFormData] = useState({ title: '', ingredients: '', instructions: '' });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const ingredientArray = formData.ingredients.split(',').map(item => item.trim());
      const payload = {
        title: formData.title,
        ingredients: ingredientArray,
        instructions: formData.instructions,
        submittedBy: currentUser?.username || 'Guest Chef'
      };

      const res = await axios.post('http://localhost:5000/api/submissions/submit', payload);
      setMessage(res.data.message);
      setFormData({ title: '', ingredients: '', instructions: '' });
    } catch (err) {
      setMessage('Submission failed. Please try again.');
    }
  };

  return (
    <div className="submission-container" style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>🍳 Submit Your Recipe to Rasa Core</h2>
      {message && <p className="status-msg" style={{ color: 'green', fontWeight: 'bold' }}>{message}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Recipe Title" 
          value={formData.title} 
          onChange={(e) => setFormData({...formData, title: e.target.value})} 
          required 
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <input 
          type="text" 
          placeholder="Ingredients (separated by commas: e.g. Rice, Coconut Milk, Salt)" 
          value={formData.ingredients} 
          onChange={(e) => setFormData({...formData, ingredients: e.target.value})} 
          required 
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <textarea 
          placeholder="Cooking Instructions..." 
          value={formData.instructions} 
          onChange={(e) => setFormData({...formData, instructions: e.target.value})} 
          required 
          rows="5"
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <button type="submit" style={{ padding: '12px', fontSize: '16px', backgroundColor: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Submit for Approval
        </button>
      </form>
    </div>
  );
};

export default UserRecipeSubmit;