import Header from "./components/Header";
import Card from "./components/Card";
import Contact from "./components/Contact";
import Hero_section from "./components/Hero_section"
import { Rocket, Zap, Smartphone } from "lucide-react";


function App() {
  return (
    <div className="min-h-screen w-full bg-slate-50">
      <Header />

      <main className="max-w-5xl mx-auto px-6 py-12 text-center">
        {/* Titre & Sous-titre */}
    
        <Hero_section/>
        {/* Grille des 3 cartes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
<Card
  icon={<Rocket />}
  title="Fast Performance"
  description="Our landing page loads quickly and runs smoothly across all devices."
/>

<Card
  icon={<Zap />}
  title="Easy to Use"
  description="Our landing page is simple and intuitive for users to navigate."
/>

<Card
  icon={<Smartphone />}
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