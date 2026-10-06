import Header from "./components/Header";
import Card from "./components/Card";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen w-full bg-slate-50">
      <Header />

      <main className="max-w-5xl mx-auto px-6 py-12 text-center">
        {/* Titre & Sous-titre */}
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

        {/* Grille des 3 cartes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            icon="🚀"
            title="Fast Performance"
            description="Our landing page loads quickly and runs smoothly across all devices."
          />
          <Card
            icon="⚡"
            title="Easy to Use"
            description="Our landing page is simple and intuitive for users to navigate."
          />
          <Card
            icon="📱"
            title="Modern Design"
            description="Our landing page features a clean, modern, and responsive design."
          />
        </div>
      </main>
         <Contact />
    </div>
  );
}

export default App;