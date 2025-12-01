// models/Comment.js - Modèle commentaire
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Le texte du commentaire est requis'],
    trim: true,
    minlength: [1, 'Le commentaire doit contenir au moins 1 caractère'],
    maxlength: [1000, 'Le commentaire ne peut pas dépasser 1000 caractères']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  recipe: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Recipe',
    required: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  likes: {
    type: Number,
    default: 0
  },
  likedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

// Index pour les requêtes
commentSchema.index({ recipe: 1, createdAt: -1 });

module.exports = mongoose.model('Comment', commentSchema);