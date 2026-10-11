import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, ShieldCheck } from 'lucide-react';
import AuthContext from '../context/AuthContext';

export default function Login() {
  const { login, error } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (await login(email, password)) navigate('/');
  };


  return (
    <div>
      {/* Bouton Retour */}
      <button onClick={()=> navigate('/')} className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to the journal
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Colonne Gauche : Image / Illustration */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[540px] flex flex-col justify-end p-8 bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          
          <div className="relative z-10 text-white">
            <div className="mb-4 bg-white/10 w-10 h-10 rounded-lg flex items-center justify-center backdrop-blur-md">
              <span>📖</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">
              A new perspective.<br />One story away.
            </h2>
            <p className="text-sm text-slate-300">
              Welcome to a community of curious readers and thoughtful storytellers. Your next chapter starts here.
            </p>
          </div>
        </div>

        {/* Colonne Droite : Formulaire de Connexion */}
        <div className="max-w-md w-full pt-4">
          <span className="text-xs font-semibold tracking-wider text-indigo-600 uppercase">
            Your chapter starts here
          </span>
          <h1 className="text-3xl font-bold text-slate-900 mt-1 mb-2">Welcome back.</h1>
          <p className="text-sm text-slate-500 mb-8">Sign in to your reader or editor account.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
                />
                <button type="button" className="absolute right-3 top-3 text-slate-400 hover:text-slate-600">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              Sign in <ArrowRight className="w-4 h-4" />
            </button>
            {error && <p className="text-sm text-red-600">{error}</p>}

          </form>

          {/* Section Comptes Démo */}
          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-bold text-slate-900">Classroom demo accounts</span>
            </div>
            <p className="text-xs text-slate-500 mb-3">
              Use a seeded account to compare reader and admin permissions. These credentials are for local learning only.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 cursor-pointer hover:border-indigo-600 transition-colors">
                <div className="text-xs font-bold text-slate-900">Reader</div>
                <div className="text-[11px] text-slate-500">Browse & read</div>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 cursor-pointer hover:border-indigo-600 transition-colors">
                <div className="text-xs font-bold text-slate-900">Admin</div>
                <div className="text-[11px] text-slate-500">Write, edit & delete</div>
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <span className="text-xs text-slate-500">
              Just here to read? <a href="#" className="text-indigo-600 hover:underline">Explore without signing in.</a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}