import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Pantry.css';

const getIngredientEmoji = (name) => {
    if (!name) return '🧺';
    const lowerName = name.toLowerCase().trim();

    if (lowerName.includes('chili') || lowerName.includes('chilli') || lowerName.includes('miris')) return '🌶️';
    if (lowerName.includes('potato') || lowerName.includes('ala')) return '🥔';
    if (lowerName.includes('coconut') || lowerName.includes('pol')) return '🥥';
    if (lowerName.includes('onion') || lowerName.includes('lunu')) return '🧅';
    if (lowerName.includes('tomato') || lowerName.includes('thakkali')) return '🍅';
    if (lowerName.includes('rice') || lowerName.includes('baath')) return '🌾';
    if (lowerName.includes('egg') || lowerName.includes('biththara')) return '🥚';
    if (lowerName.includes('milk') || lowerName.includes('kiri')) return '🥛';
    if (lowerName.includes('chicken') || lowerName.includes('mas')) return '🍗';
    if (lowerName.includes('fish') || lowerName.includes('malu')) return '🐟';
    if (lowerName.includes('lime') || lowerName.includes('dehi')) return '🍋';
    if (lowerName.includes('carrot')) return '🥕';
    if (lowerName.includes('garlic')) return '🧄';
    if (lowerName.includes('cheese')) return '🧀';
    if (lowerName.includes('oil')) return '🍾';
    if (lowerName.includes('flour') || lowerName.includes('piti')) return '🥡';

    return '🧺'; 
};

function Pantry({ user, onBackToHome }) {
    const [pantryItems, setPantryItems] = useState([]);
    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editQuantity, setEditQuantity] = useState('');

    const targetUserId = user?._id || user?.id || user?.user?._id || user?.user?.id;

    useEffect(() => {
        if (targetUserId) {
            fetchPantry();
        }
    }, [targetUserId]);

    const fetchPantry = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/pantry/${targetUserId}`);
            setPantryItems(res.data);
        } catch (err) {
            console.error("❌ Error pulling custom pantry inventory:", err);
        }
    };

    const handleAddItem = async (e) => {
        e.preventDefault();
        if (!itemName.trim() || !quantity.trim()) return;

        try {
            // UNIVERSAL BACKEND FALLBACK FIELD COMPATIBILITY MATRIX
            const payload = {
                userId: targetUserId,
                user: targetUserId,
                user_id: targetUserId,
                name: itemName.trim(),
                ingredientName: itemName.trim(),
                title: itemName.trim(),
                quantity: quantity.trim(),
                metric: quantity.trim(),
                amount: quantity.trim()
            };
            
            await axios.post('http://localhost:5000/api/pantry/add', payload);
            setItemName('');
            setQuantity('');
            fetchPantry();
        } catch (err) {
            console.error("❌ Form submit hit catch block:", err.response?.data);
            alert("Failed to inject item into virtual ledger: " + (err.response?.data?.message || err.message));
        }
    };

    const handleUpdateQuantity = async (id) => {
        if (!editQuantity.trim()) return;
        try {
            await axios.put(`http://localhost:5000/api/pantry/update/${id}`, {
                quantity: editQuantity.trim(),
                metric: editQuantity.trim()
            });
            setEditingId(null);
            setEditQuantity('');
            fetchPantry();
        } catch (err) {
            console.error("❌ Update execution failed:", err);
            alert("Error altering inventory value.");
        }
    };

    const handleDeleteItem = async (id) => {
        if (!window.confirm("Remove this item out of stock allocations?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/pantry/delete/${id}`);
            fetchPantry();
        } catch (err) {
            console.error("❌ Delete execution failed:", err);
        }
    };

    return (
        <div className="pantry-page-wrapper" style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
            
            {/* BACK NAV HEADER BAR SECTION */}
            <div className="pantry-nav-header" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '35px', textAlign: 'left' }}>
                <button className="clear-btn" style={{ height: '42px', padding: '0 20px', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }} onClick={onBackToHome}>
                    ← Back to Dashboard
                </button>
                <div className="pantry-header-titles">
                    <h1 style={{ margin: 0, fontSize: '1.7rem', fontWeight: '800', letterSpacing: '-0.5px' }}>My Personal Virtual Pantry</h1>
                    <p style={{ margin: '4px 0 0 0', fontSize: '0.9rem', color: '#64748b' }}>Logged in as: <strong>{user?.username || user?.user?.username || 'Household User'}</strong></p>
                </div>
            </div>

            <div className="pantry-split-layout-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px', alignItems: 'start' }}>
                
                {/* LEFT COLUMN: ADD INVENTORY CARD */}
                <div className="recipe-detail-view-card" style={{ padding: '30px', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                    <h2 style={{ margin: '0 0 20px 0', fontSize: '1.25rem', fontWeight: '800', textAlign: 'left' }}>➕ Restock Inventory Ledger</h2>
                    <form onSubmit={handleAddItem} className="recipe-form" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ textAlign: 'left' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '6px' }}>Ingredient Name</label>
                            <input 
                                type="text"
                                placeholder="e.g. Potatoes, Coconut Milk, Red Chili"
                                value={itemName}
                                onChange={(e) => setItemName(e.target.value)}
                                style={{ height: '46px', width: '100%', padding: '0 14px', boxSizing: 'border-box', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#f8fafc' }}
                                required
                            />
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '6px' }}>Quantity / Metric</label>
                            <input 
                                type="text"
                                placeholder="e.g. 500g, 2 Bottles, 3 Units"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                style={{ height: '46px', width: '100%', padding: '0 14px', boxSizing: 'border-box', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#f8fafc' }}
                                required
                            />
                        </div>
                        <button type="submit" style={{ height: '46px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: '#ffffff', fontWeight: '700', border: 'none', borderRadius: '10px', cursor: 'pointer', marginTop: '10px', boxShadow: '0 4px 12px rgba(99, 102, 241, 0.2)' }}>
                            Save Ingredient Asset
                        </button>
                    </form>
                </div>

                {/* RIGHT COLUMN: DISPLAY LEDGER CONTROLLER */}
                <div className="recipe-detail-view-card" style={{ padding: '30px', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', textAlign: 'left' }}>📦 Live Household Ingredients ({pantryItems.length})</h2>
                        {pantryItems.length > 0 && (
                          <button 
                            className="auth-action-btn"
                            style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: '#ffffff', border: 'none', padding: '10px 18px', fontSize: '0.82rem', fontWeight: '700', borderRadius: '10px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)' }}
                            onClick={onBackToHome}
                          >
                            ✨ Match Recipes
                          </button>
                        )}
                    </div>
                    
                    {pantryItems.length === 0 ? (
                        <div style={{ padding: '30px', color: '#64748b', textAlign: 'center', border: '1px dashed #cbd5e1', borderRadius: '12px' }}>
                            🍃 Your virtual pantry shelves are currently empty. Log items on the left to match cooking assets!
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            {pantryItems.map(item => (
                                <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', textAlign: 'left' }}>
                                        <span style={{ fontSize: '1.8rem', width: '42px', height: '42px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            {getIngredientEmoji(item.name || item.ingredientName)}
                                        </span>
                                        <div>
                                            <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: '700', color: '#0f172a', textTransform: 'capitalize' }}>{item.name || item.ingredientName}</h4>
                                            {editingId === item._id ? (
                                                <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '6px' }}>
                                                    <input 
                                                        value={editQuantity}
                                                        style={{ height: '30px', width: '90px', padding: '0 8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                                                        onChange={(e) => setEditQuantity(e.target.value)}
                                                    />
                                                    <button onClick={() => handleUpdateQuantity(item._id)} style={{ padding: '4px 8px', background: '#27ae60', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>✓</button>
                                                    <button onClick={() => setEditingId(null)} style={{ padding: '4px 8px', background: '#7f8c8d', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>✕</button>
                                                </div>
                                            ) : (
                                                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#6366f1', background: '#e0e7ff', padding: '2px 8px', borderRadius: '20px', marginTop: '4px', display: 'inline-block' }}>
                                                  {item.quantity || item.metric}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button 
                                            style={{ padding: '6px 14px', fontSize: '0.82rem', fontWeight: '600', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer', background: '#ffffff' }}
                                            onClick={() => {
                                                setEditingId(item._id);
                                                setEditQuantity(item.quantity || item.metric);
                                            }}
                                        >
                                            ✏️ Update
                                        </button>
                                        <button 
                                            style={{ padding: '6px 14px', fontSize: '0.82rem', fontWeight: '600', borderRadius: '8px', border: '1px solid #fecaca', color: '#ef4444', cursor: 'pointer', background: '#ffffff' }}
                                            onClick={() => handleDeleteItem(item._id)}
                                        >
                                            🗑️ Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Pantry;