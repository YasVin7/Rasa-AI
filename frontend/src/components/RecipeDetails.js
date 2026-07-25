import React, { useState } from 'react';
import './RecipeDetails.css';

// Dynamic emoji selector based on recipe keywords
const getRecipeEmoji = (title) => {
    if (!title) return '🍲';
    const lower = title.toLowerCase();
    if (lower.includes('dhal') || lower.includes('parippu')) return '🍛';
    if (lower.includes('sambol')) return '🌶️';
    if (lower.includes('rotti') || lower.includes('roti')) return '🫓';
    if (lower.includes('fish') || lower.includes('malu')) return '🐟';
    if (lower.includes('chicken')) return '🍗';
    if (lower.includes('soya')) return '🌱';
    return '🍽️';
};

function RecipeDetails({ recipe, isAdmin, onBack, onDelete }) {
    const [isEditing, setIsEditing] = useState(false);
    
    // Local form edit fields
    const [title, setTitle] = useState(recipe.title);
    const [time, setTime] = useState(recipe.time);
    const [instructions, setInstructions] = useState(recipe.instructions);

    if (!recipe) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading recipe profiles...</div>;

    return (
        <div className="recipe-detail-page-wrapper">
            {/* BACK NAVIGATION UTILITY BAR */}
            <div style={{ marginBottom: '25px', textAlign: 'left' }}>
                <button 
                  className="clear-btn" 
                  style={{ padding: '10px 20px', borderRadius: '12px', cursor: 'pointer', fontWeight: '700' }} 
                  onClick={onBack}
                >
                    ← Back to Recipes
                </button>
            </div>

            <div className="recipe-detail-main-grid">
                
                {/* LEFT SIDE: COMPLETE RECIPE READOUT */}
                <div className="recipe-detail-view-card">
                    {!isEditing ? (
                        <>
                            <div className="recipe-detail-main-header">
                                <span className="recipe-large-avatar">{getRecipeEmoji(recipe.title)}</span>
                                <div>
                                    <h2>{recipe.title}</h2>
                                    <span className="time-tag-large">⏱️ Ready in {recipe.time || '15'} mins</span>
                                </div>
                            </div>

                            <hr className="divider-line" />

                            <div className="recipe-detail-section-block">
                                <h3>🌾 Required Household Ingredients</h3>
                                <div className="ingredients-pill-container">
                                    {Array.isArray(recipe.ingredients) ? (
                                        recipe.ingredients.map((ing, idx) => (
                                            <span key={idx} className="ingredient-spec-pill">{ing}</span>
                                        ))
                                    ) : (
                                        <span className="ingredient-spec-pill">{recipe.ingredients}</span>
                                    )}
                                </div>
                            </div>

                            <div className="recipe-detail-section-block">
                                <h3>📝 Culinary Directions & Execution</h3>
                                <div className="instructions-markdown-box">
                                    {recipe.instructions}
                                </div>
                            </div>
                        </>
                    ) : (
                        /* ADMIN EDIT MODAL BASE */
                        <div className="recipe-form" style={{ padding: '10px 0' }}>
                            <h2>✏️ Edit Recipe Parameters</h2>
                            <input 
                                type="text"
                                style={{ marginBottom: '15px' }}
                                value={title} 
                                onChange={(e) => setTitle(e.target.value)} 
                                placeholder="Recipe Title"
                            />
                            <input 
                                type="number"
                                style={{ marginBottom: '15px' }}
                                value={time} 
                                onChange={(e) => setTime(e.target.value)} 
                                placeholder="Prep Time"
                            />
                            <textarea 
                                style={{ marginBottom: '15px' }}
                                value={instructions} 
                                onChange={(e) => setInstructions(e.target.value)} 
                                placeholder="Instructions"
                            />
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button className="search-btn" style={{ padding: '12px 25px' }} onClick={() => alert('Update middleware hook successfully triggered.')}>
                                    ✓ Save Changes
                                </button>
                                <button className="clear-btn" style={{ padding: '12px 20px' }} onClick={() => setIsEditing(false)}>
                                    ✕ Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* RIGHT SIDE: ADMIN-ONLY DELETION/EDIT PANEL CONTROL BOX */}
                {isAdmin && (
                  <div className="recipe-admin-control-card">
                      <h3>🛡️ Administration Controller</h3>
                      <p>As a verified System Administrator, you hold explicit authorization privileges to alter documents or drop this record out of the database cluster.</p>
                      
                      <div className="admin-action-vertical-stack">
                          <button 
                              className="clear-btn admin-large-action-btn"
                              style={{ border: '1px solid #7d5fff', color: '#7d5fff', background: '#ffffff', marginBottom: '12px', width: '100%', padding: '12px', fontWeight: '700', borderRadius: '12px', cursor: 'pointer' }}
                              onClick={() => setIsEditing(!isEditing)}
                          >
                              {isEditing ? "👁️ View Mode" : "✏️ Edit Recipe Content"}
                          </button>
                          
                          <button 
                              className="search-btn admin-large-action-btn"
                              style={{ background: '#e74c3c', color: '#ffffff', width: '100%', padding: '12px', fontWeight: '700', border: 'none', borderRadius: '12px', cursor: 'pointer', boxShadow: 'none' }}
                              onClick={() => onDelete(recipe._id)}
                          >
                              🗑️ Delete from Database
                          </button>
                      </div>
                  </div>
                )}

            </div>
        </div>
    );
}

export default RecipeDetails;