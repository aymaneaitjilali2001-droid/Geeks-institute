import { useState, useEffect, useContext } from "react";
import { ArrowLeft, Save, Image as ImageIcon } from "lucide-react";
import useSWR from "swr";
import { useParams, useNavigate } from "react-router-dom";

import AuthContext from "../context/AuthContext";
import { fetcher, updateArticle } from "../lib/api";

export default function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useContext(AuthContext);

  // Le backend renvoie directement l'article : { _id, title, excerpt, ... }
  const { data: article, error: loadError } = useSWR(
    id ? `/api/articles/${id}` : null,
    fetcher
  );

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

  // Ne rien afficher tant que l'on ne sait pas si l'utilisateur est admin
  if (loading || !isAuthenticated || user?.role !== "admin") {
    return null;
  }

  if (loadError) {
    return (
      <p className="text-center text-red-600 py-12">
        {loadError.message}
      </p>
    );
  }

  if (!article) {
    return (
      <p className="text-center text-slate-500 py-12">
        Loading article...
      </p>
    );
  }

  // key : le formulaire repart de zéro si on change d'article
  return <EditArticleForm key={article._id} id={id} article={article} />;
}

// Formulaire : reçoit l'article déjà chargé et l'utilise comme valeur de départ
function EditArticleForm({ id, article }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: article.title ?? "",
    excerpt: article.excerpt ?? "",
    content: article.content ?? "",
    category: article.category ?? "Culture",
    imageUrl: article.imageUrl ?? "",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [imageError, setImageError] = useState(false);

  const goBack = () => navigate(`/ArticleDetail/${id}`);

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
      await updateArticle(id, formData);

      navigate(`/ArticleDetail/${id}`);
    } catch (error) {
      alert(error.message || "Impossible de modifier l'article.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 font-sans text-slate-900">
      {/* Retour */}
      <button
        type="button"
        onClick={goBack}
        className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to article
      </button>

      {/* En-tête */}
      <header className="mb-8">
        <span className="text-[10px] font-bold tracking-widest text-indigo-600 uppercase block mb-2">
          THE EDITOR'S DESK
        </span>

        <h1 className="text-3xl font-extrabold tracking-tight mb-2">
          Edit your story
        </h1>

        <p className="text-slate-500 text-sm">
          Update your article, refine your ideas, and make every detail count.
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
            {isSaving ? "Saving..." : "Save changes"}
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
