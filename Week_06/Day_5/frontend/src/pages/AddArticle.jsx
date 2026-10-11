import { useState, useEffect, useContext } from "react";
import { ArrowLeft, Save, Image as ImageIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AuthContext from "../context/AuthContext";
import { createArticle } from "../lib/api";

export default function AddArticle() {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useContext(AuthContext);

  // Nouvel article : le formulaire démarre vide
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "Culture",
    imageUrl: "",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Rediriger si l'utilisateur n'est pas admin
  // (on attend la fin de la vérification /me avant de décider)
  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    } else if (user?.role !== "admin") {
      navigate("/", { replace: true });
    }
  }, [loading, isAuthenticated, user, navigate]);

  const goBack = () => navigate("/");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "imageUrl") {
      setImageError(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsSaving(true);

      // Le cookie de session est envoyé automatiquement (credentials: 'include')
      // Le backend renvoie l'article créé, avec son _id
      const newArticle = await createArticle(formData);

      navigate(`/ArticleDetail/${newArticle._id}`);
    } catch (error) {
      alert(error.message || "Impossible de créer l'article.");
    } finally {
      setIsSaving(false);
    }
  };

  // Ne rien afficher tant que l'on ne sait pas si l'utilisateur est admin
  if (loading || !isAuthenticated || user?.role !== "admin") {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 font-sans text-slate-900">
      {/* Retour */}
      <button
        type="button"
        onClick={goBack}
        className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to the journal
      </button>

      {/* En-tête */}
      <header className="mb-8">
        <span className="text-[10px] font-bold tracking-widest text-indigo-600 uppercase block mb-2">
          THE EDITOR'S DESK
        </span>

        <h1 className="text-3xl font-extrabold tracking-tight mb-2">
          Write a new story
        </h1>

        <p className="text-slate-500 text-sm">
          Share your ideas, add a cover image, and publish your article.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Titre */}
        <div>
          <label
            htmlFor="title"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Article title
          </label>

          <input
            id="title"
            type="text"
            name="title"
            maxLength={120}
            value={formData.title}
            onChange={handleChange}
            placeholder="Give your story a title"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            required
          />
        </div>

        {/* Description courte (champ "excerpt" côté backend) */}
        <div>
          <label
            htmlFor="excerpt"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Short description
          </label>

          <textarea
            id="excerpt"
            name="excerpt"
            rows={3}
            maxLength={300}
            value={formData.excerpt}
            onChange={handleChange}
            placeholder="Write a short introduction to your article"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-y"
            required
          />

          <p className="text-[11px] text-slate-400 mt-1">
            {formData.excerpt.length}/300 characters
          </p>
        </div>

        {/* Contenu */}
        <div>
          <label
            htmlFor="content"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Article content
          </label>

          <textarea
            id="content"
            name="content"
            rows={14}
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your story here..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-y"
            required
          />

          <p className="text-[11px] text-slate-400 mt-1">
            Separate paragraphs with a blank line to improve readability.
          </p>
        </div>

        {/* Informations complémentaires */}
        <section className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-5">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-indigo-600" />

            <h2 className="text-base font-bold">
              Article settings
            </h2>
          </div>

          {/* Catégorie */}
          <div>
            <label
              htmlFor="category"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Category
            </label>

            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              <option value="Design">Design</option>
              <option value="Product">Product</option>
              <option value="Development">Development</option>
              <option value="Culture">Culture</option>
              <option value="Travel">Travel</option>
            </select>
          </div>

          {/* Image */}
          <div>
            <label
              htmlFor="imageUrl"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Cover image URL
            </label>

            <input
              id="imageUrl"
              type="url"
              name="imageUrl"
              pattern="https://.*"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
              required
            />

            <p className="text-[11px] text-slate-400 mt-1">
              Paste a direct HTTPS link to your cover image.
            </p>
          </div>

          {/* Aperçu */}
          {formData.imageUrl && (
            <div className="rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
              {!imageError ? (
                <img
                  src={formData.imageUrl}
                  alt="Article cover preview"
                  className="w-full h-64 object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <p className="p-6 text-sm text-slate-500 text-center">
                  Unable to load this image. Check the URL.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-medium text-xs px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            {isSaving ? "Publishing..." : "Publish article"}
          </button>

          <button
            type="button"
            onClick={goBack}
            disabled={isSaving}
            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-medium text-xs px-5 py-2.5 rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
