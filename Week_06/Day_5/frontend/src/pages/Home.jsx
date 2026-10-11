
import { useState } from 'react';
import useSWR from 'swr';
import { Plus, Search } from 'lucide-react';

import FeaturedArticle from '../components/FeaturedArticle';
import ArticleCard from '../components/ArticleCard';
import Banner from '../components/Banner';
import { fetcher } from '../lib/api';
import { Link } from 'react-router-dom';
import { useContext } from "react";
import AuthContext from "../context/AuthContext";


const categories = [
  'View all',
  'Design',
  'Product',
  'Development',
  'Culture',
  'Travel',
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('View all');
  const [searchQuery, setSearchQuery] = useState('');
  
const { user } = useContext(AuthContext);
  // Récupérer les articles depuis le backend
  const { data, isLoading, error, isValidating } = useSWR(
    '/api/articles',
    fetcher
  );

  // Accepter une réponse sous forme de tableau
  // ou un objet contenant { articles: [...] }
  const articles = Array.isArray(data)
    ? data
    : data?.articles ?? [];

  // Chargement initial
  if (isLoading && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Loading articles...
      </div>
    );
  }

  // Erreur de récupération
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 px-4">
        Error: {error.message}
      </div>
    );
  }

  // Aucun article
  if (articles.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500 px-4">
        No articles yet. Start the backend and check the database.
      </div>
    );
  }

  // Article à la une
  const featured = articles[0];

  // Filtrer les articles par catégorie et par recherche
  const filteredArticles = articles.filter((article) => {
    const category = article.category ?? '';

    const title = article.title ?? '';
    const description = article.excerpt ?? article.content ?? '';

    const matchesCategory =
      selectedCategory === 'View all' ||
      category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });
  

  return (
    <div className="py-8">
      {/* En-tête */}
      <section className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-[10px] font-bold tracking-widest text-violet-600 uppercase bg-violet-50 px-3 py-1 rounded-full inline-block mb-3 border border-violet-100">
          • THE CHAPTER JOURNAL
        </span>

        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          A space for <span className="text-violet-600">curious minds.</span>
        </h1>

        <p className="text-slate-500 text-sm md:text-base leading-relaxed">
          Fresh perspectives on design, culture, and the way we live.
          <br />
          Stories worth slowing down for.
        </p>
      </section>

      {/* Article à la une */}
      <FeaturedArticle article={featured} />

      {/* Derniers articles */}
      <section className="mt-12">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              THE LATEST
            </span>

            <h2 className="text-2xl font-bold text-slate-900">
              Good stories. New perspectives.
            </h2>

            <p className="text-slate-500 text-xs mt-0.5">
              A little inspiration for your next chapter.
            </p>
          </div>

          {/* Bouton réservé à l'admin */}
          {user?.role === 'admin' && (
            <Link
              to="/AddArticle"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-1 transition-colors w-max"
            >
              <Plus className="w-4 h-4" /> New article
            </Link>
          )}
        </div>

        {/* Catégories et recherche */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />

            <input
              type="text"
              placeholder="Find a story..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <p className="text-xs text-slate-400 mb-6">
          {filteredArticles.length} stories
          {isValidating && ' · Updating...'}
        </p>

        {/* Grille des articles */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
 <Link
  to={
    user
      ? `/ArticleDetail/${article._id ?? article.id}`
      : "/login"
  }
  key={article._id ?? article.id}
>
  <ArticleCard article={article} />
</Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-500 py-8">
            No articles match your search.
          </p>
        )}
      </section>

      {/* Bannière */}
      <Banner />
    </div>
  );
}
