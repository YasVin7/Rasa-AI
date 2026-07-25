import React from 'react';
import './Navbar.css';

function Navbar({ user, onLogout }) {
    return (
        <nav className="navbar-container">
            <div className="navbar-logo">
                <h1>🍳 Rasa-AI</h1>
            </div>
            <div className="navbar-menu">
                {user ? (
                    <div className="user-badge-zone">
                        <span className="user-welcome">Welcome, <strong>{user.username}</strong> ({user.role})</span>
                        <button onClick={onLogout} className="logout-btn">Sign Out</button>
                    </div>
                ) : (
                    <span className="system-tag">Secure Mode Active</span>
                )}
            </div>
        </nav>
    );
}

export default Navbar;