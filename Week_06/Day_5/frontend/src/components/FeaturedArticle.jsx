
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

export default function FeaturedArticle({ article }) {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  if (!article) return null;

const handleClick = () => {
  if (!user) {
    navigate("/login");
    return;
  }

  navigate(`/ArticleDetail/${article._id ?? article.id}`);
};

  return (
    <div
      onClick={handleClick}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') handleClick();
      }}
      className="bg-violet-50/50 rounded-3xl p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center border border-violet-100/60 mb-16 cursor-pointer hover:shadow-lg transition-shadow"
    >
      {/* Image */}
      <div className="md:col-span-7 h-64 md:h-80 w-full rounded-2xl overflow-hidden bg-slate-200">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Contenu */}
      <div className="md:col-span-5 flex flex-col justify-center px-2">
        <div className="flex items-center gap-2 text-violet-600 font-medium text-xs mb-3">
          <span>Editor's pick</span>
          <span>•</span>
          <span className="capitalize">{article.category}</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
          {article.title}
        </h2>

        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
          {article.excerpt}
        </p>

        {/* Auteur */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-full bg-violet-200 flex items-center justify-center font-bold text-violet-700 text-xs">
            {article.author?.username?.charAt(0) ?? '?'}
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-900">
              {article.author?.username ?? 'Auteur inconnu'}
            </p>

            <p className="text-[10px] text-slate-400">
              {article.createdAt
                ? new Date(article.createdAt).toLocaleDateString()
                : ''} • Featured story
            </p>
          </div>
        </div>

        {/* Bouton et flèche */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          className="inline-flex items-center gap-1 text-slate-900 font-semibold text-sm hover:text-violet-600 transition-colors w-max"
        >
          Read the story
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}