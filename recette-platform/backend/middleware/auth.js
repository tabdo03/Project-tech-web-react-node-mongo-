// middleware/auth.js - Middleware d'authentification JWT
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Vérifier le token JWT
exports.protect = async (req, res, next) => {
  try {
    let token;

    // Vérifier si le token existe dans les headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ 
        message: 'Non autorisé - Token manquant' 
      });
    }

    // Vérifier et décoder le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Récupérer l'utilisateur depuis la base de données
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ 
        message: 'Utilisateur non trouvé' 
      });
    }

    if (!req.user.isActive) {
      return res.status(401).json({ 
        message: 'Compte désactivé' 
      });
    }

    next();
  } catch (error) {
    console.error('Erreur d\'authentification:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Token invalide' });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expiré' });
    }

    res.status(401).json({ 
      message: 'Non autorisé - Erreur d\'authentification' 
    });
  }
};

// Middleware pour vérifier les rôles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Le rôle ${req.user.role} n'est pas autorisé à accéder à cette ressource`
      });
    }
    next();
  };
};

// Middleware pour vérifier la propriété d'une ressource
exports.checkOwnership = (Model) => {
  return async (req, res, next) => {
    try {
      const resource = await Model.findById(req.params.id);

      if (!resource) {
        return res.status(404).json({ message: 'Ressource non trouvée' });
      }

      // Vérifier si l'utilisateur est le propriétaire ou admin
      if (resource.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ 
          message: 'Non autorisé - Vous n\'êtes pas le propriétaire de cette ressource' 
        });
      }

      req.resource = resource;
      next();
    } catch (error) {
      res.status(500).json({ 
        message: 'Erreur lors de la vérification de propriété',
        error: error.message 
      });
    }
  };
};