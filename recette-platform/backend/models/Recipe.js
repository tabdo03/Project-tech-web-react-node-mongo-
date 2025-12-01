// models/Recipe.js - Modèle recette
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Le titre est requis'],
    trim: true,
    minlength: [3, 'Le titre doit contenir au moins 3 caractères'],
    maxlength: [100, 'Le titre ne peut pas dépasser 100 caractères']
  },
  description: {
    type: String,
    maxlength: [500, 'La description ne peut pas dépasser 500 caractères']
  },
  ingredients: [{
    type: String,
    required: [true, 'Au moins un ingrédient est requis']
  }],
  instructions: {
    type: String,
    required: [true, 'Les instructions sont requises'],
    minlength: [10, 'Les instructions doivent contenir au moins 10 caractères']
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
  },
  prepTime: {
    type: String,
    required: [true, 'Le temps de préparation est requis']
  },
  servings: {
    type: Number,
    min: [1, 'Le nombre de portions doit être au moins 1'],
    default: 4
  },
  difficulty: {
    type: String,
    enum: ['Facile', 'Moyen', 'Difficile'],
    default: 'Moyen'
  },
  category: {
    type: String,
    enum: ['Entrée', 'Plat principal', 'Dessert', 'Boisson', 'Snack', 'Autre'],
    default: 'Autre'
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  favorites: {
    type: Number,
    default: 0
  },
  favoritedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
  }],
  tags: [{
    type: String,
    trim: true
  }],
  isPublished: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index pour la recherche
recipeSchema.index({ title: 'text', ingredients: 'text', tags: 'text' });

// Méthode pour ajouter aux favoris
recipeSchema.methods.addToFavorites = async function(userId) {
  if (!this.favoritedBy.includes(userId)) {
    this.favoritedBy.push(userId);
    this.favorites += 1;
    await this.save();
  }
};

// Méthode pour retirer des favoris
recipeSchema.methods.removeFromFavorites = async function(userId) {
  const index = this.favoritedBy.indexOf(userId);
  if (index > -1) {
    this.favoritedBy.splice(index, 1);
    this.favorites -= 1;
    await this.save();
  }
};

module.exports = mongoose.model('Recipe', recipeSchema);