// routes/comments.js - Routes des commentaires
const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Recipe = require('../models/Recipe');
const { protect, checkOwnership } = require('../middleware/auth');

// @route   GET /api/comments/recipe/:recipeId
// @desc    Obtenir tous les commentaires d'une recette
// @access  Public
router.get('/recipe/:recipeId', async (req, res) => {
  try {
    const comments = await Comment.find({ recipe: req.params.recipeId })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: comments.length,
      comments
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des commentaires:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la récupération des commentaires',
      error: error.message 
    });
  }
});

// @route   POST /api/comments/:recipeId
// @desc    Ajouter un commentaire à une recette
// @access  Private
router.post('/:recipeId', protect, async (req, res) => {
  try {
    const { text, rating } = req.body;

    // Validation
    if (!text) {
      return res.status(400).json({ 
        message: 'Le texte du commentaire est requis' 
      });
    }

    // Vérifier si la recette existe
    const recipe = await Recipe.findById(req.params.recipeId);
    if (!recipe) {
      return res.status(404).json({ 
        message: 'Recette non trouvée' 
      });
    }

    // Créer le commentaire
    const comment = await Comment.create({
      text,
      rating,
      author: req.user._id,
      recipe: req.params.recipeId
    });

    // Ajouter le commentaire à la recette
    recipe.comments.push(comment._id);
    await recipe.save();

    // Populate l'auteur
    const populatedComment = await Comment.findById(comment._id)
      .populate('author', 'name avatar');

    res.status(201).json({
      success: true,
      message: 'Commentaire ajouté avec succès',
      comment: populatedComment
    });
  } catch (error) {
    console.error('Erreur lors de la création du commentaire:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la création du commentaire',
      error: error.message 
    });
  }
});

// @route   PUT /api/comments/:id
// @desc    Mettre à jour un commentaire
// @access  Private (propriétaire uniquement)
router.put('/:id', protect, checkOwnership(Comment), async (req, res) => {
  try {
    const { text, rating } = req.body;

    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { text, rating },
      { new: true, runValidators: true }
    ).populate('author', 'name avatar');

    res.status(200).json({
      success: true,
      message: 'Commentaire mis à jour avec succès',
      comment
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du commentaire:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la mise à jour du commentaire',
      error: error.message 
    });
  }
});

// @route   DELETE /api/comments/:id
// @desc    Supprimer un commentaire
// @access  Private (propriétaire uniquement)
router.delete('/:id', protect, checkOwnership(Comment), async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    // Retirer le commentaire de la recette
    await Recipe.findByIdAndUpdate(comment.recipe, {
      $pull: { comments: comment._id }
    });

    await Comment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Commentaire supprimé avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du commentaire:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la suppression du commentaire',
      error: error.message 
    });
  }
});

// @route   POST /api/comments/:id/like
// @desc    Liker/Disliker un commentaire
// @access  Private
router.post('/:id/like', protect, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ 
        message: 'Commentaire non trouvé' 
      });
    }

    const hasLiked = comment.likedBy.includes(req.user._id);

    if (hasLiked) {
      // Retirer le like
      comment.likedBy = comment.likedBy.filter(id => id.toString() !== req.user._id.toString());
      comment.likes -= 1;
    } else {
      // Ajouter le like
      comment.likedBy.push(req.user._id);
      comment.likes += 1;
    }

    await comment.save();

    res.status(200).json({
      success: true,
      message: hasLiked ? 'Like retiré' : 'Like ajouté',
      likes: comment.likes,
      hasLiked: !hasLiked
    });
  } catch (error) {
    console.error('Erreur lors du like:', error);
    res.status(500).json({ 
      message: 'Erreur lors du like',
      error: error.message 
    });
  }
});

module.exports = router;