
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Restore authentication after page refresh
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      const storedToken = localStorage.getItem('token');

      if (storedUser && storedToken) {
        const parsedUser = JSON.parse(storedUser);

        setUser(parsedUser);
        setToken(storedToken);

        api.defaults.headers.common.Authorization =
          `Bearer ${storedToken}`;
      } else {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    } catch (error) {
      console.error('Authentication restoration failed:', error);

      localStorage.removeItem('user');
      localStorage.removeItem('token');
    } finally {
      setAuthLoading(false);
    }
  }, []);

  // Save authentication details
  const saveAuth = (userData, accessToken) => {
    if (!userData || !accessToken) {
      throw new Error('Invalid authentication response');
    }

    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', accessToken);

    setUser(userData);
    setToken(accessToken);

    api.defaults.headers.common.Authorization =
      `Bearer ${accessToken}`;
  };

  // Login
  const login = async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password
    });

    const { user, token } = response.data;

    saveAuth(user, token);

    return response.data;
  };

  // Register
  const register = async (name, email, password) => {
    const response = await api.post('/auth/register', {
      name,
      email,
      password
    });

    const { user, token } = response.data;

    saveAuth(user, token);

    return response.data;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');

    setUser(null);
    setToken(null);

    delete api.defaults.headers.common.Authorization;
  };

  const isAuthenticated = Boolean(user && token);
  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        authLoading,
        isAuthenticated,
        isAdmin
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
};
