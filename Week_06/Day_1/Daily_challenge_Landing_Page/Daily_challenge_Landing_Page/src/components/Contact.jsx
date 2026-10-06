function Contact() {
  return (
    <section className="py-16 px-6 max-w-4xl mx-auto">
      {/* En-tête de section */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-800 mb-2">
          Contact Us
        </h2>
        <p className="text-slate-500 text-sm">
          Have any questions? Send us a message and we'll get back to you as soon as possible.
        </p>
      </div>

      {/* Carte du formulaire */}
      <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Colonne gauche (Texte) */}
          <div className="text-left">
            <h3 className="text-xl font-bold text-slate-800 mb-3">
              Contact Us
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Have any questions? Send us a message and we'll get back to you as soon as possible.
            </p>
          </div>

          {/* Colonne droite (Formulaire) */}
          <form className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400/50 bg-slate-50/50"
            />

            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400/50 bg-slate-50/50 resize-none"
            ></textarea>

            <button
              type="submit"
              className="w-full rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium py-3 text-sm transition-colors shadow-sm"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
