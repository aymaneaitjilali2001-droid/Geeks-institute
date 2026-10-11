
import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    excerpt: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },

    content: {
      type: String,
      required: true,
      maxlength: 30000,
    },

    imageUrl: {
      type: String,
      validate: {
        validator: (value) =>
          /^https:\/\/.+/i.test(value),
        message: "imageUrl doit être une URL HTTPS valide.",
      },
    },

    category: {
      type: String,
      enum: [
        "Design",
        "Product",
        "Development",
        "Culture",
        "Travel",
      ],
      required: true,
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Article = mongoose.model("Article", articleSchema);

export default Article;
