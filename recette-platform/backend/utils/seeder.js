// utils/seeder.js - Script pour peupler la base de données avec des données de test
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Recipe = require('../models/Recipe');
const Comment = require('../models/Comment');

dotenv.config();

// Connexion à MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connexion à MongoDB'))
  .catch(err => {
    console.error('❌ Erreur de connexion:', err);
    process.exit(1);
  });

// Données de test
const users = [
  {
    name: 'Chef Ahmed',
    email: 'ahmed@example.com',
    password: 'password123',
    avatar: '👨‍🍳',
    bio: 'Chef spécialisé en cuisine tunisienne traditionnelle'
  },
  {
    name: 'Chef Fatma',
    email: 'fatma@example.com',
    password: 'password123',
    avatar: '👩‍🍳',
    bio: 'Passionnée de pâtisserie orientale'
  },
  {
    name: 'Chef Leila',
    email: 'leila@example.com',
    password: 'password123',
    avatar: '👩‍🍳',
    bio: 'Cuisine méditerranéenne et fusion'
  }
];

const recipes = [
  {
    title: 'Couscous Tunisien Traditionnel',
    description: 'Le célèbre couscous tunisien avec agneau et légumes',
    ingredients: [
      '500g de semoule moyenne',
      '1kg de viande d\'agneau',
      '4 carottes',
      '2 navets',
      '2 courgettes',
      '200g de pois chiches',
      '2 tomates',
      'Épices (harissa, cumin, coriandre)',
      'Huile d\'olive'
    ],
    instructions: 'Faire cuire la viande avec les épices dans une grande marmite. Ajouter les légumes coupés en morceaux. Préparer la semoule à la vapeur dans un couscoussier. Disposer la semoule dans un grand plat, ajouter la viande et les légumes par-dessus. Servir chaud avec le bouillon à part.',
    image: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=800',
    prepTime: '2h',
    servings: 6,
    difficulty: 'Moyen',
    category: 'Plat principal',
    tags: ['tunisien', 'traditionnel', 'couscous']
  },
  {
    title: 'Tajine de Poulet aux Olives',
    description: 'Tajine parfumé au citron confit et olives',
    ingredients: [
      '1 poulet entier coupé',
      '3 pommes de terre',
      '2 oignons',
      '100g d\'olives vertes',
      '2 citrons confits',
      'Safran',
      'Gingembre',
      'Coriandre fraîche'
    ],
    instructions: 'Faire revenir le poulet avec les oignons dans une cocotte. Ajouter les épices et un peu d\'eau. Laisser mijoter 30 minutes. Ajouter les pommes de terre coupées. Cuire 30 minutes. Ajouter les olives et le citron confit. Cuire encore 15 minutes.',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800',
    prepTime: '1h30',
    servings: 4,
    difficulty: 'Facile',
    category: 'Plat principal',
    tags: ['tajine', 'poulet', 'marocain']
  },
  {
    title: 'Makroud aux Dattes',
    description: 'Pâtisserie tunisienne traditionnelle',
    ingredients: [
      '500g de semoule fine',
      '200g de dattes dénoyautées',
      '100g de beurre fondu',
      '250ml de miel',
      'Huile pour friture',
      'Eau de fleur d\'oranger'
    ],
    instructions: 'Préparer la pâte avec la semoule, le beurre et un peu d\'eau. Préparer la farce en mixant les dattes. Former des boudins de pâte, farcir avec les dattes, découper en losanges. Frire dans l\'huile chaude. Tremper dans le miel chaud parfumé à l\'eau de fleur d\'oranger.',
    image: 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=800',
    prepTime: '45min',
    servings: 20,
    difficulty: 'Moyen',
    category: 'Dessert',
    tags: ['pâtisserie', 'dattes', 'tunisien']
  },
  {
    title: 'Brik à l\'Oeuf',
    description: 'Spécialité tunisienne croustillante',
    ingredients: [
      'Feuilles de brick',
      '4 oeufs',
      '200g de thon',
      '2 pommes de terre',
      'Câpres',
      'Persil',
      'Huile pour friture'
    ],
    instructions: 'Faire cuire et écraser les pommes de terre. Mélanger avec le thon, câpres et persil. Placer la farce sur une feuille de brick. Ajouter un oeuf cru. Plier en triangle. Frire dans l\'huile chaude jusqu\'à dorure.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800',
    prepTime: '30min',
    servings: 4,
    difficulty: 'Facile',
    category: 'Entrée',
    tags: ['brik', 'tunisien', 'frit']
  },
  {
    title: 'Chorba Frik',
    description: 'Soupe tunisienne au blé vert concassé',
    ingredients: [
      '300g de frik (blé vert concassé)',
      '500g de viande d\'agneau',
      '2 tomates',
      '1 oignon',
      'Céleri',
      'Coriandre',
      'Menthe',
      'Épices'
    ],
    instructions: 'Faire revenir la viande avec l\'oignon. Ajouter les tomates et les épices. Ajouter de l\'eau et porter à ébullition. Ajouter le frik lavé. Cuire 1h à feu doux. Ajouter le céleri et les herbes fraîches en fin de cuisson.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800',
    prepTime: '1h15',
    servings: 6,
    difficulty: 'Facile',
    category: 'Entrée',
    tags: ['soupe', 'frik', 'ramadan']
  },
  {
    title: 'Salade Mechouia',
    description: 'Salade tunisienne de légumes grillés',
    ingredients: [
      '4 poivrons',
      '4 tomates',
      '2 oignons',
      '4 gousses d\'ail',
      'Huile d\'olive',
      'Citron',
      'Thon (optionnel)',
      'Oeufs durs (optionnel)'
    ],
    instructions: 'Griller les légumes au four ou sur le grill. Éplucher et couper en petits morceaux. Écraser l\'ail. Mélanger tous les ingrédients avec huile d\'olive, citron et sel. Servir avec thon et oeufs durs.',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800',
    prepTime: '40min',
    servings: 4,
    difficulty: 'Facile',
    category: 'Entrée',
    tags: ['salade', 'grillé', 'végétarien']
  }
];

const comments = [
  {
    text: 'Excellente recette ! Le couscous était parfait.',
    rating: 5
  },
  {
    text: 'Merci pour cette recette authentique. Ma famille a adoré.',
    rating: 5
  },
  {
    text: 'Très bonne recette, j\'ai ajouté un peu plus d\'épices.',
    rating: 4
  }
];

// Fonction pour importer les données
const importData = async () => {
  try {
    // Supprimer les données existantes
    await User.deleteMany();
    await Recipe.deleteMany();
    await Comment.deleteMany();

    console.log('🗑️  Données existantes supprimées');

    // Créer les utilisateurs
    const createdUsers = await User.insertMany(users);
    console.log('✅ Utilisateurs créés');

    // Assigner les recettes aux utilisateurs
    const recipesWithAuthors = recipes.map((recipe, index) => ({
      ...recipe,
      author: createdUsers[index % createdUsers.length]._id
    }));

    const createdRecipes = await Recipe.insertMany(recipesWithAuthors);
    console.log('✅ Recettes créées');

    // Créer des commentaires
    const commentsWithData = comments.map((comment, index) => ({
      ...comment,
      author: createdUsers[index % createdUsers.length]._id,
      recipe: createdRecipes[index % createdRecipes.length]._id
    }));

    const createdComments = await Comment.insertMany(commentsWithData);
    console.log('✅ Commentaires créés');

    // Mettre à jour les recettes avec les commentaires
    for (let i = 0; i < createdComments.length; i++) {
      const comment = createdComments[i];
      await Recipe.findByIdAndUpdate(comment.recipe, {
        $push: { comments: comment._id }
      });
    }

    console.log('✅ Relations créées');
    console.log('🎉 Importation réussie !');
    process.exit();
  } catch (error) {
    console.error('❌ Erreur lors de l\'importation:', error);
    process.exit(1);
  }
};

// Fonction pour supprimer les données
const deleteData = async () => {
  try {
    await User.deleteMany();
    await Recipe.deleteMany();
    await Comment.deleteMany();

    console.log('🗑️  Toutes les données ont été supprimées');
    process.exit();
  } catch (error) {
    console.error('❌ Erreur lors de la suppression:', error);
    process.exit(1);
  }
};

// Exécution selon l'argument
if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
} else {
  console.log('Usage:');
  console.log('  node seeder.js -i  (pour importer les données)');
  console.log('  node seeder.js -d  (pour supprimer les données)');
  process.exit();
}