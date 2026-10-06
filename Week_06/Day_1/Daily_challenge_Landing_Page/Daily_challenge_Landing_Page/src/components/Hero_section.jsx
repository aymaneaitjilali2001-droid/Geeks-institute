function Hero_section(){
    return(
    <>
        <h1 className="text-4xl font-extrabold text-slate-800 mb-4">
          Build a Responsive Landing Page with React
        </h1>
        <p className="text-slate-500 max-w-xl mx-auto mb-8 text-base">
          A mini-project to practice building responsive landing pages using React components.
        </p>

        {/* Bouton d'action */}
        <button className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-3 rounded-lg shadow transition-colors mb-16">
          Get Started
        </button>
    </>
    )
}
export default Hero_section;