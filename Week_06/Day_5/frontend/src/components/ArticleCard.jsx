import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ArticleCard({ article }) {
  
const { title, excerpt, category, author, createdAt, imageUrl } = article;

  return (
    <div className="group flex flex-col cursor-pointer">
      {/* Image avec Overlay & Badges */}
      <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-4 bg-slate-100">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Infos Auteur / Date en bas à gauche */}
        <div className="absolute bottom-3 left-3 text-white text-xs">
          <p className="font-medium">{author?.username}</p>
          <p className="opacity-80 text-[10px]">{new Date(createdAt).toLocaleDateString()}</p>
        </div>

        {/* Categorie en bas à droite */}
        <div className="absolute bottom-3 right-3 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-[10px] font-medium uppercase tracking-wider">
          {category}
        </div>
      </div>

      {/* Titre & Flèche */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-slate-900 text-base group-hover:text-violet-600 transition-colors line-clamp-2">
          {title}
        </h3>
        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-violet-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-1" />
      </div>

      {/* Description */}
      <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
        {excerpt}
      </p>

      {/* Lien Read story */}
      <span className="inline-flex items-center gap-1 text-violet-600 font-medium text-xs mt-3 group-hover:underline">
        Read story <ArrowUpRight className="w-3 h-3" />
      </span>
    </div>
  );
}