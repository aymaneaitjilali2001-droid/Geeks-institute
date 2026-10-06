function Card({ icon, title, description }) {
  return (
    <div className="flex flex-col items-center rounded-xl bg-white p-8 text-center shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      {/* Icône */}
      <div className="mb-4 text-5xl">
        {icon}
      </div>

      {/* Titre */}
      <h2 className="mb-3 text-xl font-bold text-slate-800">
        {title}
      </h2>

      {/* Description */}
      <p className="text-sm leading-relaxed text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default Card;
