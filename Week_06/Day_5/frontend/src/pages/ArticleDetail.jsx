
import { useContext,useEffect } from "react";
import { Link, useParams,useNavigate } from "react-router-dom";
import useSWR from "swr";
import {
  ArrowLeft,
  Edit3,
  Trash2,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import AuthContext from "../context/AuthContext";
import { fetcher, deleteArticle } from "../lib/api";
import ArticleCard from "../components/ArticleCard";

export default function ArticleDetail() {
  const { id } = useParams();
  const { user, isAuthenticated, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  // Attendre la fin de la vérification /me avant de rediriger
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [loading, isAuthenticated, navigate]);

  // Récupérer l'article demandé
  const {
    data: detailData,
    isLoading,
    error,
  } = useSWR(id ? `/api/articles/${id}` : null, fetcher);

  // Récupérer tous les articles pour les recommandations
  const { data: articlesData } = useSWR("/api/articles", fetcher);

  const article =
    detailData?.article ??
    detailData?.data?.article ??
    detailData?.data ??
    detailData;

  const articles = Array.isArray(articlesData)
    ? articlesData
    : articlesData?.articles ?? [];

  const relatedArticles = articles
    .filter((item) => String(item._id ?? item.id) !== String(id))
    .slice(0, 3);

  const isAdmin = user?.role === "admin";

  // Chargement
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Loading article...
      </div>
    );
  }

  // Erreur
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Error: {error.message}
      </div>
    );
  }

  // Article introuvable
  if (!article || !(article._id ?? article.id)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-slate-500">
        <p>Article not found.</p>
        <Link to="/" className="text-violet-600 hover:underline">
          Back to home
        </Link>
      </div>
    );
  }

  const title = article.title ?? "Untitled article";
  const description = article.excerpt ?? article.description ?? "";
  const content = article.content ?? "";
  const category = article.category ?? "General";
  const author = article.author?.username ?? article.author ?? "Unknown author";
  const image =
    article.image ??
    article.imageUrl ??
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80";

  const createdAt = article.createdAt
    ? new Date(article.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  const readingTime = Math.max(
    1,
    Math.ceil(content.trim().split(/\s+/).filter(Boolean).length / 200)
  );

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this article?"
    );

    if (!confirmed) return;

    try {
      // Le cookie de session est envoyé automatiquement (credentials: 'include')
      await deleteArticle(article._id ?? article.id);

      window.location.href = "/";
    } catch (err) {
      window.alert(err.message || "Unable to delete the article.");
    }
  }
  

  return (
    <article className="max-w-4xl mx-auto py-6 px-4">
      {/* Retour */}
      <Link
        to="/"
        className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900 mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        All stories
      </Link>

      {/* En-tête */}
      <header className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-[10px] font-bold tracking-wider text-violet-600 bg-violet-50 px-3 py-1 rounded-full inline-block mb-4 uppercase border border-violet-100">
          {category}
        </span>

        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
          {title}
        </h1>

        {description && (
          <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-6">
            {description}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 mb-6">
          <span className="font-semibold text-slate-900">{author}</span>

          {createdAt && (
            <>
              <span>•</span>
              <span>{createdAt}</span>
            </>
          )}

          <span>•</span>

          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {readingTime} min read
          </span>
        </div>

        {/* Actions administrateur */}
        {isAdmin && (
          <div className="flex items-center justify-center gap-3">
            <Link
              to={`/EditArticle/${article._id ?? article.id}`}
              className="flex items-center gap-1.5 border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 px-3.5 py-1.5 rounded-lg text-xs font-medium"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit article
            </Link>

            <button
              type="button"
              onClick={handleDelete}
              className="flex items-center gap-1.5 bg-rose-50 border border-rose-100 text-rose-600 hover:bg-rose-100 px-3.5 py-1.5 rounded-lg text-xs font-medium"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          </div>
        )}
      </header>

      {/* Image principale */}
      <div className="w-full h-80 md:h-[450px] rounded-3xl overflow-hidden mb-12 shadow-md bg-slate-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Contenu */}
      <div className="max-w-2xl mx-auto space-y-6 text-slate-700 text-sm md:text-base leading-relaxed">
        <span className="text-[10px] font-bold text-violet-600 uppercase tracking-widest block mb-2">
          A CHAPTER WORTH READING
        </span>

        <div className="whitespace-pre-line">
          {content || description || "No content available for this article."}
        </div>

        {/* Auteur */}
        <div className="pt-8 mt-12 border-t border-slate-100 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-stone-200 text-stone-700 font-bold flex items-center justify-center text-xs">
            {String(author)
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>

          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              WRITTEN BY
            </span>
            <p className="font-bold text-slate-900 text-sm">{author}</p>
          </div>
        </div>
      </div>

      {/* Recommandations */}
      <section className="mt-20 pt-12 border-t border-slate-100">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[10px] font-bold text-violet-600 uppercase tracking-widest block mb-1">
              KEEP EXPLORING
            </span>

            <h2 className="text-2xl font-bold text-slate-900">
              Your next good read.
            </h2>
          </div>

          <Link
            to="/"
            className="text-xs font-semibold text-slate-700 hover:text-violet-600 flex items-center gap-1"
          >
            View all stories
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedArticles.map((relatedArticle) => (
            <Link
              key={relatedArticle._id ?? relatedArticle.id}
              to={`/ArticleDetail/${relatedArticle._id ?? relatedArticle.id}`}
            >
              <ArticleCard article={relatedArticle} />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
