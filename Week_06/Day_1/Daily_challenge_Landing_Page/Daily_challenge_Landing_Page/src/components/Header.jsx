import { Rocket } from "lucide-react";
function Header() {
  return (
    <header className="w-full bg-slate-50 border-b border-gray-100 px-8 py-4">
      <div className="w-full flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-2 font-bold text-slate-800 text-xl">
          <Rocket className="w-7 h-7" />
          <span>Company</span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm text-slate-600 font-medium">
          <a href="#home" className="hover:text-slate-900 transition-colors">
            Home
          </a>
          <a href="#features" className="hover:text-slate-900 transition-colors">
            Features
          </a>
          <a href="#contact" className="hover:text-slate-900 transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;