import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Pantry from './components/Pantry';
import RecipeDetails from './components/RecipeDetails';

// 💡 NEW IMPORTS FOR SUBMISSION PIPELINE
import UserRecipeSubmit from './components/UserRecipeSubmit';
import AdminApprovalQueue from './components/AdminApprovalQueue';

// APPLICATION STYLE DECK IMPORT INDEX
import './App.css';
import './components/RecipeCard.css';
import './components/HomeDashboard.css';
import './components/RecipeForm.css';

function App() {
  const [user, setUser] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [allRecipes, setAllRecipes] = useState([]); // Master copy of all recipes
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home'); // Page state router ('home', 'pantry', 'recipe-details', 'submit-recipe', 'admin-approvals')
  const [selectedRecipe, setSelectedRecipe] = useState(null); // Active single card detail pointer

  // Recipe Creation Form Input Fields States
  const [recipeTitle, setRecipeTitle] = useState('');
  const [recipeTime, setRecipeTime] = useState('');
  const [recipeIngredients, setRecipeIngredients] = useState('');
  const [recipeInstructions, setRecipeInstructions] = useState('');

  // 1. Session check on application boot
  useEffect(() => {
    const savedUser = localStorage.getItem('rasa_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // 2. Load and auto-calculate recipe matching whenever the user logs in
  useEffect(() => {
    if (user) {
      fetchRecipesAndCrossMatch();
    }
  }, [user]);

  // Fetches master catalog AND pulls user pantry records to automatically isolate matches
  const fetchRecipesAndCrossMatch = async () => {
    try {
      // Step A: Fetch all master recipe documents
      const recipesRes = await axios.get('http://localhost:5000/api/recipes');
      const masterRecipes = recipesRes.data;
      setAllRecipes(masterRecipes);

      // Step B: Fetch the authenticated user's real-time pantry inventory tracking list
      const targetUserId = user?._id || user?.id || user?.user?._id || user?.user?.id;
      const pantryRes = await axios.get(`http://localhost:5000/api/pantry/${targetUserId}`);
      
      // Step C: Clean and extract string names out of the database structure matrix
      const userPantryItems = pantryRes.data.map(item => 
        (item.name || '').toLowerCase().trim()
      ).filter(name => name !== '');

      // Step D: CORE AUTOMATED ENGINE - Filter global catalog using active kitchen stocks
      if (userPantryItems.length > 0) {
        const matchedResults = masterRecipes.filter(recipe => {
          return recipe.ingredients.some(ingredient =>
            userPantryItems.includes(ingredient.toLowerCase().trim())
          );
        });
        setRecipes(matchedResults);
      } else {
        // If pantry is completely bare, display all items as exploratory defaults
        setRecipes(masterRecipes);
      }
    } catch (err) {
      console.error("❌ Failed to compile systems data sets synchronization loop:", err);
    }
  };

  const handleAddRecipe = async (e) => {
    e.preventDefault();
    if (!recipeTitle.trim() || !recipeIngredients.trim() || !recipeInstructions.trim()) {
      alert("Please populate all primary required recipe configuration items.");
      return;
    }

    try {
      const ingredientsArray = recipeIngredients
        .split(',')
        .map(item => item.trim())
        .filter(item => item !== '');

      const payload = {
        title: recipeTitle.trim(),
        time: recipeTime.trim() || '15',
        ingredients: ingredientsArray,
        instructions: recipeInstructions.trim()
      };

      await axios.post('http://localhost:5000/api/recipes/add', payload);
      
      setRecipeTitle(''); setRecipeTime(''); setRecipeIngredients(''); setRecipeInstructions('');
      alert("🎉 Recipe broadcasted and compiled into global cluster storage successfully!");
      fetchRecipesAndCrossMatch(); 
    } catch (err) {
      console.error("❌ Failed adding recipe item:", err);
    }
  };

  const handleDeleteRecipe = async (id) => {
    if (!window.confirm("Are you absolutely sure you want to permanently delete this recipe?")) return;
    
    try {
      await axios.delete(`http://localhost:5000/api/recipes/delete/${id}`);
      alert("🗑️ Recipe dropped out of global database cluster successfully.");
      setSelectedRecipe(null);
      setCurrentView('home');
      fetchRecipesAndCrossMatch();
    } catch (err) {
      console.error("❌ Failed to drop recipe:", err);
    }
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('rasa_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null); setCurrentView('home'); setSelectedRecipe(null);
    localStorage.removeItem('rasa_user');
  };

  if (loading) {
    return (
      <div className="login-page-bg">
        <div style={{ color: '#7d5fff', fontWeight: 'bold', fontSize: '1.2rem' }}>
          Initializing Rasa Core Systems...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="login-page-bg">
        <Login onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  const isAdmin = user?.role === 'admin' || user?.user?.role === 'admin';

  // INTERCEPT ROUTE A: Pass update callback prop into the virtual pantry screen asset controller
  if (currentView === 'pantry') {
    return (
      <div className="App-container">
        <Navbar user={user} onLogout={handleLogout} />
        <Pantry 
          user={user} 
          onBackToHome={() => {
            setCurrentView('home');
            fetchRecipesAndCrossMatch(); // RECALCULATES ON RETURN
          }} 
        />
      </div>
    );
  }

  // 💡 INTERCEPT ROUTE B: Read full preparation details layer track
  if (currentView === 'recipe-details' && selectedRecipe) {
    return (
      <div className="App-container">
        <Navbar user={user} onLogout={handleLogout} />
        <RecipeDetails 
          recipe={selectedRecipe} 
          isAdmin={isAdmin} 
          onBack={() => {
            setSelectedRecipe(null);
            setCurrentView('home');
            fetchRecipesAndCrossMatch();
          }} 
          onDelete={handleDeleteRecipe}
        />
      </div>
    );
  }

  // 💡 INTERCEPT ROUTE C: User Recipe Submission Form
  if (currentView === 'submit-recipe') {
    return (
      <div className="App-container">
        <Navbar user={user} onLogout={handleLogout} />
        <div style={{ padding: '20px' }}>
          <button 
            className="auth-action-btn" 
            style={{ marginBottom: '20px' }}
            onClick={() => setCurrentView('home')}
          >
            ← Back to Home
          </button>
          <UserRecipeSubmit currentUser={user} />
        </div>
      </div>
    );
  }

  // 💡 INTERCEPT ROUTE D: Admin Recipe Approval Queue
  if (currentView === 'admin-approvals') {
    return (
      <div className="App-container">
        <Navbar user={user} onLogout={handleLogout} />
        <div style={{ padding: '20px' }}>
          <button 
            className="auth-action-btn" 
            style={{ marginBottom: '20px' }}
            onClick={() => setCurrentView('home')}
          >
            ← Back to Home
          </button>
          <AdminApprovalQueue />
        </div>
      </div>
    );
  }

  return (
    <div className="App-container">
      <Navbar user={user} onLogout={handleLogout} />

      <main className="dashboard-main-content">
        
        {/* LEFT BRANDING PANEL */}
        <div className="hero-branding-left-panel">
          <div className="dashboard-hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80" 
              alt="Sri Lankan Culinary Masterclass" 
              className="dashboard-hero-banner"
            />
            <div className="hero-image-overlay-text">
              <h2>Rasa Core Engine</h2>
              <p>Smart Household Management</p>
            </div>
          </div>
          <div className="branding-panel-body">
            <h4>Pantry Engine Active</h4>
            <p>Your workspace dynamically scans tracking ledger records inside the cluster database to isolate instant recipe options with zero search entry required.</p>
          </div>
        </div>

        {/* RIGHT PANELS INTERFACES */}
        <div className="workspace-right-panel">
          
          {/* Aligned Header Panel Block */}
          <div className="pantry-card-centered">
            <div className="pantry-card-header-flex" style={{ marginBottom: 0, gap: '10px', flexWrap: 'wrap' }}>
              <div>
                <h2>🍳 Live Kitchen Pantry Matcher</h2>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.88rem', color: '#64748b', fontWeight: '500' }}>
                  Auto-matching recipes running directly on your live ledger ingredients array.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button 
                  className="auth-action-btn" 
                  onClick={() => setCurrentView('pantry')}
                >
                  ✨ Setup My Kitchen Pantry
                </button>

                {/* 💡 USER ACTION: Add My Recipe Button */}
                <button 
                  className="auth-action-btn" 
                  style={{ backgroundColor: '#10b981' }}
                  onClick={() => setCurrentView('submit-recipe')}
                >
                  ➕ Add My Recipe
                </button>

                {/* 💡 ADMIN ACTION: View Approval Queue Button */}
                {isAdmin && (
                  <button 
                    className="auth-action-btn" 
                    style={{ backgroundColor: '#8b5cf6' }}
                    onClick={() => setCurrentView('admin-approvals')}
                  >
                    🛡️ Admin Approvals
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* SECURITY NOTIFICATION STRIPS */}
          {isAdmin ? (
            <div className="user-notice-info" style={{ backgroundColor: '#eefcf5', color: '#1e7e4e', borderLeft: '4px solid #27ae60' }}>
              🚀 Administrative permissions authenticated. Global recipe contribution tools are fully active below.
            </div>
          ) : (
            <div className="user-notice-info" style={{ backgroundColor: '#fff9e6', color: '#b7791f', borderLeft: '4px solid #f6ad55' }}>
              💡 Standard Account access active. Submit recipes via the "Add My Recipe" button above for administrative review.
            </div>
          )}

          {/* ADMIN RECIPE CONTRIBUTIONS INPUT FORM BLOCK */}
          {isAdmin && (
            <section className="form-section" style={{ margin: 0, maxWidth: '100%' }}>
              <h2>✍️ Contribute New Sri Lankan Culinary Masterpiece (Instant Publish)</h2>
              <form onSubmit={handleAddRecipe} className="recipe-form">
                <div className="recipe-form-row-grid">
                  <input 
                    type="text" 
                    placeholder="Recipe Title (e.g., Spicy Dhal Curry)" 
                    value={recipeTitle}
                    onChange={(e) => setRecipeTitle(e.target.value)}
                    required
                  />
                  <input 
                    type="number" 
                    placeholder="Prep Time (mins)" 
                    value={recipeTime}
                    onChange={(e) => setRecipeTime(e.target.value)}
                  />
                </div>
                <input 
                  type="text" 
                  placeholder="Ingredients (separate with commas, e.g., lentils, onion, chili)" 
                  value={recipeIngredients}
                  onChange={(e) => setRecipeIngredients(e.target.value)}
                  required
                />
                <textarea 
                  placeholder="Step-by-step preparation and execution directions..." 
                  value={recipeInstructions}
                  onChange={(e) => setRecipeInstructions(e.target.value)}
                  required
                />
                <button type="submit" className="save-btn">
                  🚀 Publish to Global Database
                </button>
              </form>
            </section>
          )}

          {/* CAROUSEL CONTAINER VIEWPORT */}
          <section className="list-section" style={{ marginTop: '10px' }}>
            <h2>📋 Recommended for You ({recipes.length})</h2>
            
            <div className="recipe-horizontal-scroll-axis">
              {recipes.length > 0 ? (
                recipes.map(recipe => (
                  <div 
                    key={recipe._id} 
                    className="recipe-card-modular"
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      setSelectedRecipe(recipe);
                      setCurrentView('recipe-details');
                    }}
                  >
                    <div className="recipe-card-header">
                      <h3>{recipe.title}</h3>
                      <span className="time-tag">⏱️ {recipe.time || '15'} mins</span>
                    </div>
                    
                    <div className="recipe-card-body">
                      <p className="ingredients-label"><strong>Required Ingredients:</strong></p>
                      <p className="ingredients-chips">
                        {Array.isArray(recipe.ingredients) ? recipe.ingredients.join(', ') : recipe.ingredients}
                      </p>
                      <div className="instructions-container">
                        {recipe.instructions}
                      </div>
                      <span className="read-more-link">
                        Click to read full steps →
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ padding: '40px', color: '#7f8c8d', textAlign: 'center', width: '100%', background: '#ffffff', borderRadius: '16px', border: '1px dashed #dddddd' }}>
                  🍃 No recipes directly match your current kitchen pantry stocks. Try adding new items or staples to your inventory list!
                </div>
              )}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default App;