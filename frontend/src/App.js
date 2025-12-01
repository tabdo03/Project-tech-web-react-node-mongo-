import React, { useState, useEffect } from 'react';
import { Search, Plus, Heart, LogOut, Trash2, MessageSquare, Clock, Users, ChefHat, X } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

const LoginView = ({ loginData, setLoginData, handleLogin, loading, error, setView }) => (
  <div className="min-h-screen flex items-center justify-center p-4" style={{background: 'linear-gradient(to bottom right, #ffedd5, #fecaca)'}}>
    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
      <div className="text-center mb-8">
        <ChefHat className="w-16 h-16 mx-auto text-orange-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800">Connexion</h2>
      </div>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}
      <div className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={loginData.email|| ''}
          onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={loginData.password|| ''}
          onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors disabled:opacity-50">
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </div>
      <p className="text-center mt-4 text-gray-600">
        Pas de compte ? 
        <button onClick={() => setView('register')} className="text-orange-500 font-semibold ml-2 hover:underline">S'inscrire</button>
      </p>
    </div>
  </div>
);


  const RegisterView = ({ registerData, setRegisterData, handleRegister, loading, error, setView }) => (
  <div className="min-h-screen flex items-center justify-center p-4" style={{background: 'linear-gradient(to bottom right, #ffedd5, #fecaca)'}}>
    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
      <div className="text-center mb-8">
        <ChefHat className="w-16 h-16 mx-auto text-orange-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800">Inscription</h2>
      </div>
      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">{error}</div>}
      <div className="space-y-4">
        <input
          placeholder="Nom complet"
          value={registerData.name || ''}
          onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <input
          type="email"
          placeholder="Email"
          value={registerData.email || ''}
          onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={registerData.password || ''}
          onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors disabled:opacity-50">
          {loading ? 'Inscription...' : 'S\'inscrire'}
        </button>
      </div>
      <p className="text-center mt-4 text-gray-600">
        Déjà un compte ?
        <button onClick={() => setView('login')} className="text-orange-500 font-semibold ml-2 hover:underline">Se connecter</button>
      </p>
    </div>
  </div>
);


const RecipeDetailView = ({ selectedRecipe, setView }) => {
  if (!selectedRecipe) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <button
        onClick={() => setView('home')}
        className="mb-4 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
      >
        ← Retour
      </button>

      <h1 className="text-3xl font-bold mb-2">{selectedRecipe.title}</h1>
      <div className="flex items-center text-gray-600 mb-4 space-x-4">
        <span className="flex items-center">
          <Users className="w-4 h-4 mr-1" />
          {selectedRecipe.author?.avatar} {selectedRecipe.author?.name}
        </span>
        <span className="flex items-center">
          <Clock className="w-4 h-4 mr-1" /> {selectedRecipe.prepTime}
        </span>
      </div>

      <img
        src={selectedRecipe.image}
        alt={selectedRecipe.title}
        className="w-full max-w-3xl mb-6 rounded-lg"
      />

      <h2 className="text-xl font-semibold mb-2">Ingrédients</h2>
      <ul className="list-disc list-inside mb-4">
        {selectedRecipe.ingredients?.map((ing, i) => <li key={i}>{ing}</li>)}
      </ul>

      <h2 className="text-xl font-semibold mb-2">Instructions</h2>
      <p className="mb-4">{selectedRecipe.instructions}</p>

      <h2 className="text-xl font-semibold mb-2">Commentaires</h2>
      {selectedRecipe.comments?.length > 0 ? (
        <ul className="space-y-2">
          {selectedRecipe.comments.map((c, i) => (
            <li key={i} className="p-2 bg-white rounded-lg shadow-sm">
              <strong>{c.author?.name}:</strong> {c.text}
            </li>
          ))}
        </ul>
      ) : (
        <p>Aucun commentaire pour cette recette.</p>
      )}
    </div>
  );
};

const AddRecipeView = ({ recipeData, setRecipeData, handleAddRecipe, loading, error, setView }) => (
  <div className="min-h-screen p-8 bg-gray-50">
    <button onClick={() => setView('home')} className="mb-4 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
      ← Retour
    </button>
    <h1 className="text-2xl font-bold mb-4">Ajouter une recette</h1>
    {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">{error}</div>}
    <div className="space-y-4 max-w-md">
      <input placeholder="Titre" value={recipeData.title} onChange={(e) => setRecipeData({ ...recipeData, title: e.target.value })} className="w-full p-3 border rounded-lg" />
      <input placeholder="Image URL" value={recipeData.image} onChange={(e) => setRecipeData({ ...recipeData, image: e.target.value })} className="w-full p-3 border rounded-lg" />
      <input placeholder="Temps de préparation" value={recipeData.prepTime} onChange={(e) => setRecipeData({ ...recipeData, prepTime: e.target.value })} className="w-full p-3 border rounded-lg" />
      <textarea placeholder="Ingrédients (1 par ligne)" value={recipeData.ingredients} onChange={(e) => setRecipeData({ ...recipeData, ingredients: e.target.value })} className="w-full p-3 border rounded-lg" rows={4} />
      <textarea placeholder="Instructions" value={recipeData.instructions} onChange={(e) => setRecipeData({ ...recipeData, instructions: e.target.value })} className="w-full p-3 border rounded-lg" rows={6} />
      <button onClick={handleAddRecipe} disabled={loading} className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 disabled:opacity-50">
        {loading ? 'Ajout en cours...' : 'Ajouter la recette'}
      </button>
    </div>
  </div>
);


  const RecipeCard = ({ recipe, currentUser, favorites, toggleFavorite, setSelectedRecipe, setView }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" 
        />
        {currentUser && (
          <button
            onClick={() => toggleFavorite(recipe.id)}
            className={`absolute top-3 right-3 p-2 rounded-full shadow-lg transition-all ${
              favorites.includes(recipe.id) ? 'bg-red-500' : 'bg-white'
            }`}>
            <Heart className={`w-5 h-5 ${favorites.includes(recipe.id) ? 'text-white fill-white' : 'text-gray-600'}`} />
          </button>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{recipe.title}</h3>
        <div className="flex items-center text-gray-600 text-sm mb-3 space-x-4">
          <span className="flex items-center"><Clock className="w-4 h-4 mr-1" />{recipe.prepTime}</span>
          <span className="flex items-center">
  <Users className="w-4 h-4 mr-1" />
  {recipe.author?.avatar} {recipe.author?.name}
</span>

        </div>
        <div className="flex items-center justify-between">
          <span className="text-orange-500 font-semibold flex items-center">
            <Heart className="w-4 h-4 mr-1" />{recipe.favorites}
          </span>
          <button
  onClick={() => { setSelectedRecipe(recipe); setView('detail'); }}
  className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-semibold"
>
  Voir détails
</button>

        </div>
      </div>
    </div>
  );

  const HomeView = ( {
  recipes,
  filteredRecipes,
  currentRecipes,
  currentPage,
  totalPages,
  setCurrentPage,
  searchTerm,
  setSearchTerm,
  loading,
  error,
  currentUser,
  favorites,
  toggleFavorite,
  setSelectedRecipe,
  setView,
  handleLogout
}) => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ChefHat className="w-8 h-8 text-orange-500" />
            <h1 className="text-2xl font-bold text-gray-800">CuisinePartage</h1>
          </div>
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <span className="text-gray-700">Bonjour, {currentUser.name}</span>
                <button onClick={() => setView('add')} className="flex items-center bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                  <Plus className="w-5 h-5 mr-2" /> Ajouter
                </button>
                <button onClick={() => setView('favorites')} className="flex items-center text-gray-700 hover:text-orange-500 transition-colors">
                  <Heart className="w-5 h-5 mr-2" /> Favoris ({favorites.length})
                </button>
                <button onClick={handleLogout} className="flex items-center text-gray-700 hover:text-orange-500 transition-colors">
                  <LogOut className="w-5 h-5 mr-2" /> Déconnexion
                </button>
              </>
            ) : (
              <button onClick={() => setView('login')} className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors font-semibold">
                Connexion
              </button>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher des recettes ou ingrédients..."
              value={searchTerm || ''}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm"
            />
          </div>
        </div>

        {loading ? (
  <div className="text-center py-16">
    <p className="text-gray-500 text-xl">Chargement...</p>
  </div>
) : recipes.length === 0 ? (
  <div className="text-center py-16">
    <p className="text-gray-500 text-xl">Aucune recette disponible pour le moment (demarer le Backend svp (http://localhost:5000/api/recipes))</p>
  </div>
) : filteredRecipes.length === 0 ? (
  <div className="text-center py-16">
    <p className="text-gray-500 text-xl">Aucune recette ne correspond à votre recherche</p>
  </div>
) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {currentRecipes.map(recipe => <RecipeCard key={recipe.id}
    recipe={recipe}
    currentUser={currentUser}
    favorites={favorites}
    toggleFavorite={toggleFavorite}
    setSelectedRecipe={setSelectedRecipe}
    setView={setView} />)}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors">
                  Précédent
                </button>
                <span className="px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold">
                  {currentPage} / {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors">
                  Suivant
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

export default function RecipeApp() {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(null);
  const [view, setView] = useState('home');
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const recipesPerPage = 6;

  // Form states
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '' });
  const [recipeData, setRecipeData] = useState({
    title: '',
    image: '',
    prepTime: '',
    ingredients: '',
    instructions: ''
  });
  const [commentText, setCommentText] = useState('');

  // Load recipes on mount
  useEffect(() => {
    fetchRecipes();
  }, []);

  // ============ API CALLS ============

  const fetchRecipes = async () => {
  try {
    setLoading(true);
    const response = await fetch(`${API_URL}/recipes`);
    const data = await response.json();

    // Make sure recipes is always an array
 setRecipes(Array.isArray(data) ? data : data.recipes || []);
    setError('');
    console.log('Fetched recipes:', data);
  } catch (err) {
    setError('Erreur lors du chargement des recettes');
    console.error(err);
  } finally {
    setLoading(false);
  }
};



  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Login failed');
      }

      const data = await response.json();
      setToken(data.token);
      setCurrentUser(data.user);
      setView('home');
      setLoginData({ email: '', password: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Registration failed');
      }

      const data = await response.json();
      setToken(data.token);
      setCurrentUser(data.user);
      setView('home');
      setRegisterData({ name: '', email: '', password: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setCurrentUser(null);
    setView('home');
    setFavorites([]);
  };

  const handleAddRecipe = async () => {
    if (!recipeData.title || !recipeData.instructions) {
      setError('Titre et instructions sont requis');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch(`${API_URL}/recipes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
         body: JSON.stringify({
    title: recipeData.title,
    image: recipeData.image,
    prepTime: recipeData.prepTime,
    ingredients: recipeData.ingredients
                  .split('\n')
                  .map(i => i.trim())
                  .filter(i => i !== ""),
    instructions: recipeData.instructions
        })
      });

      if (!response.ok) throw new Error('Failed to add recipe');

      await fetchRecipes(); // Refresh recipes
      setView('home');
      setRecipeData({ title: '', image: '', prepTime: '', ingredients: '', instructions: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRecipe = async (id) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/recipes/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Failed to delete recipe');

      await fetchRecipes();
      setSelectedRecipe(null);
      setView('home');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (recipeId, text) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/recipes/${recipeId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text })
      });

      if (!response.ok) throw new Error('Failed to add comment');

      await fetchRecipes();
      const updatedRecipe = recipes.find(r => r.id === recipeId);
      setSelectedRecipe(updatedRecipe);
      setCommentText('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (recipeId) => {
    try {
      const response = await fetch(`${API_URL}/recipes/${recipeId}/favorite`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Failed to toggle favorite');

      if (favorites.includes(recipeId)) {
        setFavorites(favorites.filter(id => id !== recipeId));
      } else {
        setFavorites([...favorites, recipeId]);
      }

      await fetchRecipes();
    } catch (err) {
      setError(err.message);
    }
  };

  // Filtered and paginated recipes
  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.ingredients?.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(indexOfFirstRecipe, indexOfLastRecipe);
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  // ============ VIEWS ============

  // Outside of RecipeApp


  // Simplified other views for space - add RecipeDetailView, AddRecipeView, FavoritesView similar to above
if (view === 'login') {
    return (
      <LoginView
        loginData={loginData}
        setLoginData={setLoginData}
        handleLogin={handleLogin}
        loading={loading}
        error={error}
        setView={setView}
      />
    );
  } else if (view === 'register') {
    return (
      <RegisterView
        registerData={registerData}
        setRegisterData={setRegisterData}
        handleRegister={handleRegister}
        loading={loading}
        error={error}
        setView={setView}
      />
    );
  } else if (view === 'detail') {
    return <RecipeDetailView selectedRecipe={selectedRecipe} setView={setView} />;
  } else if (view === 'add') {
    return (
      <AddRecipeView
        recipeData={recipeData}
        setRecipeData={setRecipeData}
        handleAddRecipe={handleAddRecipe}
        loading={loading}
        error={error}
        setView={setView}
      />
    );
  } else {
    // Default: Home view
    return (
      <HomeView
        recipes={recipes}
        filteredRecipes={filteredRecipes}
        currentRecipes={currentRecipes}
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        loading={loading}
        error={error}
        currentUser={currentUser}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        setSelectedRecipe={setSelectedRecipe}
        setView={setView}
        handleLogout={handleLogout}
      />
    );
  }
}

