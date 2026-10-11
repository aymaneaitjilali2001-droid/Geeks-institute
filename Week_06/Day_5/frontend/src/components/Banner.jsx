import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function Banner() {
  return (
    <div className="bg-violet-50 border border-violet-100/60 rounded-2xl p-6 md:p-8 my-16 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center flex-shrink-0">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-base md:text-lg">
            Every great idea starts with a little curiosity.
          </h3>
          <p className="text-slate-500 text-xs md:text-sm">
            Pick a topic. Follow a thought. Find your next perspective.
          </p>
        </div>
      </div>

      <button className="bg-violet-600 hover:bg-violet-700 text-white font-medium text-xs px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap">
        Explore culture <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}