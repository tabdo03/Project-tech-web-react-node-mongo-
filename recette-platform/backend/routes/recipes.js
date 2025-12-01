// routes/recipes.js - Routes des recettes
const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');
const User = require('../models/User');
const { protect, checkOwnership } = require('../middleware/auth');

// @route   GET /api/recipes
// @desc    Obtenir toutes les recettes (avec pagination et recherche)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || '';
    const category = req.query.category;
    const difficulty = req.query.difficulty;

    // Construire la requête
    let query = { isPublished: true };

    // Recherche textuelle
    if (search) {
      query.$text = { $search: search };
    }

    // Filtres
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;

    // Récupérer les recettes
    const recipes = await Recipe.find(query)
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Compter le total
    const total = await Recipe.countDocuments(query);

    res.status(200).json({
      success: true,
      count: recipes.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      recipes
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des recettes:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la récupération des recettes',
      error: error.message 
    });
  }
});

// @route   GET /api/recipes/:id
// @desc    Obtenir une recette par ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate('author', 'name avatar bio')
      .populate({
        path: 'comments',
        populate: { path: 'author', select: 'name avatar' }
      });

    if (!recipe) {
      return res.status(404).json({ 
        message: 'Recette non trouvée' 
      });
    }

    res.status(200).json({
      success: true,
      recipe
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de la recette:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la récupération de la recette',
      error: error.message 
    });
  }
});

// @route   POST /api/recipes
// @desc    Créer une nouvelle recette
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, ingredients, instructions, image, prepTime, servings, difficulty, category, tags } = req.body;

    // Validation
    if (!title || !ingredients || !instructions || !prepTime) {
      return res.status(400).json({ 
        message: 'Veuillez remplir tous les champs requis' 
      });
    }

    // Créer la recette
    const recipe = await Recipe.create({
      title,
      description,
      ingredients,
      instructions,
      image,
      prepTime,
      servings,
      difficulty,
      category,
      tags,
      author: req.user._id
    });

    // Ajouter la recette aux créations de l'utilisateur
    await User.findByIdAndUpdate(req.user._id, {
      $push: { createdRecipes: recipe._id }
    });

    const populatedRecipe = await Recipe.findById(recipe._id)
      .populate('author', 'name avatar');

    res.status(201).json({
      success: true,
      message: 'Recette créée avec succès',
      recipe: populatedRecipe
    });
  } catch (error) {
    console.error('Erreur lors de la création de la recette:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la création de la recette',
      error: error.message 
    });
  }
});

// @route   PUT /api/recipes/:id
// @desc    Mettre à jour une recette
// @access  Private (propriétaire uniquement)
router.put('/:id', protect, checkOwnership(Recipe), async (req, res) => {
  try {
    const { title, description, ingredients, instructions, image, prepTime, servings, difficulty, category, tags } = req.body;

    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        ingredients,
        instructions,
        image,
        prepTime,
        servings,
        difficulty,
        category,
        tags
      },
      { new: true, runValidators: true }
    ).populate('author', 'name avatar');

    res.status(200).json({
      success: true,
      message: 'Recette mise à jour avec succès',
      recipe
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la recette:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la mise à jour de la recette',
      error: error.message 
    });
  }
});

// @route   DELETE /api/recipes/:id
// @desc    Supprimer une recette
// @access  Private (propriétaire uniquement)
router.delete('/:id', protect, checkOwnership(Recipe), async (req, res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);

    // Retirer la recette des favoris et créations des utilisateurs
    await User.updateMany(
      {},
      { 
        $pull: { 
          favorites: req.params.id,
          createdRecipes: req.params.id 
        } 
      }
    );

    res.status(200).json({
      success: true,
      message: 'Recette supprimée avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la suppression de la recette:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la suppression de la recette',
      error: error.message 
    });
  }
});

// @route   POST /api/recipes/:id/favorite
// @desc    Ajouter/retirer une recette des favoris
// @access  Private
router.post('/:id/favorite', protect, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ 
        message: 'Recette non trouvée' 
      });
    }

    const user = await User.findById(req.user._id);
    const isFavorite = user.favorites.includes(recipe._id);

    if (isFavorite) {
      // Retirer des favoris
      await recipe.removeFromFavorites(req.user._id);
      user.favorites = user.favorites.filter(id => id.toString() !== recipe._id.toString());
      await user.save();

      res.status(200).json({
        success: true,
        message: 'Recette retirée des favoris',
        isFavorite: false
      });
    } else {
      // Ajouter aux favoris
      await recipe.addToFavorites(req.user._id);
      user.favorites.push(recipe._id);
      await user.save();

      res.status(200).json({
        success: true,
        message: 'Recette ajoutée aux favoris',
        isFavorite: true
      });
    }
  } catch (error) {
    console.error('Erreur lors de la gestion des favoris:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la gestion des favoris',
      error: error.message 
    });
  }
});

// @route   GET /api/recipes/user/:userId
// @desc    Obtenir les recettes d'un utilisateur
// @access  Public
router.get('/user/:userId', async (req, res) => {
  try {
    // Récupérer les recettes
const recipes = await Recipe.find(query)
  .populate('author', 'name avatar')
  .sort({ createdAt: -1 })
  .skip(skip)
  .limit(limit);

// Map _id to id
const formattedRecipes = recipes.map(r => ({
  id: r._id, // <-- this is the key
  title: r.title,
  image: r.image,
  prepTime: r.prepTime,
  ingredients: r.ingredients,
  instructions: r.instructions,
  author: r.author.name || 'Unknown',
  favorites: r.favorites || 0,
  comments: r.comments || []
}));

// Compter le total
const total = await Recipe.countDocuments(query);

res.status(200).json({
  success: true,
  count: formattedRecipes.length,
  total,
  totalPages: Math.ceil(total / limit),
  currentPage: page,
  recipes: formattedRecipes
});


    res.status(200).json({
      success: true,
      count: recipes.length,
      recipes
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des recettes:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la récupération des recettes',
      error: error.message 
    });
  }
});

module.exports = router;