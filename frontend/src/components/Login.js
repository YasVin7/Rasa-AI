import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';

function Login({ onLoginSuccess }) {
    const [isRegister, setIsRegister] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');

    const handleAuthSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isRegister ? 'register' : 'login';
        try {
            const res = await axios.post(`http://localhost:5000/api/auth/${endpoint}`, { 
                username, 
                password, 
                role 
            });
            
            if (isRegister) {
                alert("Account created! Please sign in.");
                setIsRegister(false);
            } else {
                onLoginSuccess(res.data.user);
            }
        } catch (err) {
            alert(err.response?.data?.message || "Authentication verification dropped.");
        }
    };

    return (
        <div className="login-split-container">
            
            {/* LEFT SIDE PANEL */}
            <div className="login-branding-panel">
                <div className="brand-header-group">
                    <svg width="56" height="56" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0px 4px 8px rgba(187, 154, 247, 0.25))' }}>
                        <path d="M54 12V22M66 12V22" stroke="#7aa2f7" strokeWidth="2.5" strokeLinecap="round"/>
                        <circle cx="60" cy="10" r="2" fill="#7aa2f7" />
                        <circle cx="48" cy="14" r="1.5" fill="#bb9af7" />
                        <circle cx="72" cy="14" r="1.5" fill="#bb9af7" />
                        <path d="M36 78L12 70C8 68.5 8 64.5 12 63L36 67" stroke="#7aa2f7" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M36 67C36 83.5 46.5 94 66 94C85.5 94 96 83.5 96 67C96 64 94.5 59 91.5 55" stroke="#7aa2f7" strokeWidth="6" strokeLinecap="round"/>
                        <circle cx="66" cy="60" r="24" fill="#ffffff" stroke="#bb9af7" strokeWidth="5" />
                        <path d="M52 38L44 24" stroke="#bb9af7" strokeWidth="4" strokeLinecap="round"/>
                        <circle cx="44" cy="24" r="3.5" fill="#7aa2f7" />
                        <path d="M80 38L88 24" stroke="#bb9af7" strokeWidth="4" strokeLinecap="round"/>
                        <circle cx="88" cy="24" r="3.5" fill="#7aa2f7" />
                        <circle cx="56" cy="56" r="4.5" fill="#bb9af7" />
                        <circle cx="76" cy="56" r="4.5" fill="#bb9af7" />
                        <path d="M58 70C62 73 70 73 74 70" stroke="#bb9af7" strokeWidth="3.5" strokeLinecap="round"/>
                    </svg>
                    <h1 className="brand-title">Rasa-AI</h1>
                </div>
                
                <h2 className="project-statement">
                    Smart Sri Lankan Recipe <br /> 
                    <span className="accent-text-run">& Food Waste Reduce</span>
                </h2>
                
                <div className="feature-pill-badge">
                    ✨ Your Intelligent Kitchen Companion
                </div>
                
                <ul className="login-feature-list">
                    <li className="login-feature-item">
                        <div className="feature-icon-wrapper">🍳</div>
                        <p className="feature-text-block">
                            <strong>Cook with What You Have</strong>
                        </p>
                    </li>
                    <li className="login-feature-item">
                        <div className="feature-icon-wrapper">📱</div>
                        <p className="feature-text-block">
                            <strong>Your Virtual Pantry</strong>
                        </p>
                    </li>
                    <li className="login-feature-item">
                        <div className="feature-icon-wrapper">📝</div>
                        <p className="feature-text-block">
                            <strong>Share Your Recipes</strong>
                        </p>
                    </li>
                </ul>
            </div>

            {/* RIGHT SIDE PANEL */}
            <div className="login-form-panel">
                <div className="login-box-card">
                    
                    <div className="form-brand-header">
                        <svg width="72" height="72" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0px 4px 12px rgba(187, 154, 247, 0.45))' }}>
                            <path d="M54 12V22M66 12V22" stroke="#7aa2f7" strokeWidth="2.5" strokeLinecap="round"/>
                            <circle cx="60" cy="10" r="2" fill="#7aa2f7" />
                            <circle cx="48" cy="14" r="1.5" fill="#bb9af7" />
                            <circle cx="72" cy="14" r="1.5" fill="#bb9af7" />
                            <path d="M36 78L12 70C8 68.5 8 64.5 12 63L36 67" stroke="#7aa2f7" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M36 67C36 83.5 46.5 94 66 94C85.5 94 96 83.5 96 67C96 64 94.5 59 91.5 55" stroke="#7aa2f7" strokeWidth="6" strokeLinecap="round"/>
                            <circle cx="66" cy="60" r="24" fill="#ffffff" stroke="#bb9af7" strokeWidth="5" />
                            <path d="M52 38L44 24" stroke="#bb9af7" strokeWidth="4" strokeLinecap="round"/>
                            <circle cx="44" cy="24" r="3.5" fill="#7aa2f7" />
                            <path d="M80 38L88 24" stroke="#bb9af7" strokeWidth="4" strokeLinecap="round"/>
                            <circle cx="88" cy="24" r="3.5" fill="#7aa2f7" />
                            <circle cx="56" cy="56" r="4.5" fill="#bb9af7" />
                            <circle cx="76" cy="56" r="4.5" fill="#bb9af7" />
                            <path d="M58 70C62 73 70 73 74 70" stroke="#bb9af7" strokeWidth="3.5" strokeLinecap="round"/>
                        </svg>
                        <h2 className="form-brand-title">
                            {isRegister ? "Register to " : "Login to "}
                            <span className="form-title-accent">Rasa-AI</span>
                        </h2>
                    </div>

                    <form onSubmit={handleAuthSubmit} className="auth-form-layout">
                        <input 
                            placeholder="Username" 
                            value={username} 
                            onChange={e => setUsername(e.target.value)} 
                            required 
                        />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            value={password} 
                            onChange={e => setPassword(e.target.value)} 
                            required 
                        />
                        
                        {isRegister && (
                            <div className="role-selector">
                                <label>Designated System Role:</label>
                                <select value={role} onChange={e => setRole(e.target.value)}>
                                    <option value="user">Standard User (Pantry Access)</option>
                                    <option value="admin">System Administrator (Recipe Manager)</option>
                                </select>
                            </div>
                        )}
                        
                        <button type="submit" className="auth-action-btn">
                            {isRegister ? "Register Account" : "Access Console"}
                        </button>
                    </form>
                    <p className="toggle-auth-prompt" onClick={() => setIsRegister(!isRegister)}>
                        {isRegister ? "Already have an account? Log In" : "Need an account? Register here"}
                    </p>
                </div>
            </div>

        </div>
    );
}

export default Login;