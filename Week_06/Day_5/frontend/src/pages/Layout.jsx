
import { Outlet, Link, useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { LogOut } from "lucide-react";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";



export default function Layout() {
   const { user, isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans text-slate-900">
      {/* En-tête */}
      <header className="max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo : toujours visible */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-slate-900 text-white p-2 rounded-lg flex items-center justify-center">
            <span className="font-bold text-lg">📖</span>
          </div>
          <span className="font-bold text-xl tracking-tight">chapter.</span>
        </Link>

        {/* Menu : toujours visible */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-slate-900 transition-colors">The journal</Link>
          <Link to="/" className="hover:text-slate-900 transition-colors">Design</Link>
          <Link to="/" className="hover:text-slate-900 transition-colors">Culture</Link>
          <Link to="/" className="hover:text-slate-900 transition-colors">Travel</Link>
        </nav>

        {/* Droite : change selon la connexion */}
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-violet-200 flex items-center justify-center font-bold text-violet-700 text-xs">
              {user?.username?.charAt(0)}
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-slate-900">{user?.username}</p>
              <p className="text-[10px] text-slate-400 capitalize">{user?.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="border border-slate-200 hover:bg-slate-100 text-slate-700 text-sm font-medium px-3 py-2 rounded-lg flex items-center gap-1 transition-colors"
            >
              Logout <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-1 transition-colors"
          >
            Sign in <ArrowUpRight className="w-4 h-4" />
          </Link>
        )}
      </header>


      {/* Contenu dynamique */}
      <main className="max-w-7xl w-full mx-auto px-6 py-4 flex-grow">
        <Outlet />
      </main>

      {/* Pied de page */}
      <footer className="max-w-7xl w-full mx-auto px-6 py-12 border-t border-slate-100 mt-12 text-sm text-slate-500">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-slate-900 text-white p-1.5 rounded-lg">
                <span>📖</span>
              </div>
              <span className="font-bold text-lg text-slate-900">
                chapter.
              </span>
            </div>
            <p className="text-slate-500 max-w-sm">
              A place for fresh ideas, thoughtful stories, and a little everyday inspiration.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3">Explore</h4>
            <ul className="space-y-2">
              <li><Link to="/">All stories (7)</Link></li>
              <li><Link to="/design">Design & creativity</Link></li>
              <li><Link to="/travel">Places & perspectives</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3">Your chapter</h4>
            <ul className="space-y-2">
              <li><Link to="/login">Reader & editor access</Link></li>
              <li>
                <Link to="/about" className="flex items-center gap-1">
                  Built to learn <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-slate-100 text-xs text-slate-400">
          <p>© 2026 Chapter. A classroom journal.</p>
          <p>Made for curious minds. Built with React.</p>
        </div>
      </footer>
    </div>
  );
}
