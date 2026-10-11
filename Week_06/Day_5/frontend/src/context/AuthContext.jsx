
import {
  createContext,
  useEffect,
  useState,
} from "react";
import { fetcher } from '../lib/api';

const AuthContext = createContext(null);


export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Vérifier si l'utilisateur est déjà connecté
  useEffect(() => {
    async function fetchUser() {
      try {
        const data = await fetcher("/api/auth/me", {
          credentials: "include",
        });

        setUser(data.user);
        setIsAuthenticated(Boolean(data.user));
      } catch {
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  // Connexion
  async function login(email, password) {
    try {
      setError("");

      const data = await fetcher("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

    
  setUser(data.user);
setIsAuthenticated(true);
return true;
    } catch (error) {
      setError(error.message || "Une erreur est survenue");
      return false;
    }
  }

  // Déconnexion
  async function logout() {
    try {
      await fetcher("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      setError(error.message || "Erreur lors de la déconnexion");
      return;
    }

    setUser(null);
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
