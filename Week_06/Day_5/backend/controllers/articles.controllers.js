
import mongoose from "mongoose";
import Article from '../models/articles.js';


// GET /api/articles
// Retourner les résumés avec le nom de l'auteur, du plus récent au plus ancien
export const getArticles = async (req, res) => {
  try {
    const articles = await Article.find()
      .select("title excerpt imageUrl category author createdAt")
      .populate("author", "username")
      .sort({ createdAt: -1 });

    return res.status(200).json(articles);
  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la récupération des articles",
    });
  }
};

// GET /api/articles/:id
// Retourner un article complet ou 404 s'il n'existe pas
export const getArticleById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        message: "Article introuvable",
      });
    }

    const article = await Article.findById(id)
      .populate("author", "username");

    if (!article) {
      return res.status(404).json({
        message: "Article introuvable",
      });
    }

    return res.status(200).json(article);
  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la récupération de l'article",
    });
  }
};

// POST /api/articles
// Admin uniquement : créer un article
export const createArticle = async (req, res) => {
  try {
    const article = await Article.create({
      ...req.body,
      author: req.user.id,
    });

    return res.status(201).json(article);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Données invalides",
        errors: error.message,
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Identifiant ou donnée invalide",
      });
    }

    return res.status(500).json({
      message: "Erreur lors de la création de l'article",
    });
  }
};

// PUT /api/articles/:id
// Admin uniquement : modifier un article
export const updateArticle = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        message: "Article introuvable",
      });
    }

    // Empêcher le client de modifier l'auteur
    const { author, _id, createdAt, updatedAt, ...updates } = req.body;

    const article = await Article.findByIdAndUpdate(
      id,
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    ).populate("author", "username");

    if (!article) {
      return res.status(404).json({
        message: "Article introuvable",
      });
    }

    return res.status(200).json(article);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        message: "Données invalides",
        errors: error.message,
      });
    }

    return res.status(500).json({
      message: "Erreur lors de la modification de l'article",
    });
  }
};

// DELETE /api/articles/:id
// Admin uniquement : supprimer un article
export const deleteArticle = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        message: "Article introuvable",
      });
    }

    const article = await Article.findByIdAndDelete(id);

    if (!article) {
      return res.status(404).json({
        message: "Article introuvable",
      });
    }

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la suppression de l'article",
    });
  }
};
