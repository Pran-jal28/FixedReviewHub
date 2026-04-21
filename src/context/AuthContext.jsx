import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../api/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const response = await authService.login(credentials);

    const fixedUser = {
      id: response.user.id,
      email: response.user.email,
      name: response.user.name || response.user.email.split('@')[0]
    };

    localStorage.setItem('accessToken', response.token);
    localStorage.setItem('user', JSON.stringify(fixedUser));

    setUser(fixedUser);
    return response;
  };

  const register = async (userData) => {
    const response = await authService.register(userData);

    const fixedUser = {
      id: response.user.id,
      email: response.user.email,
      name: response.user.name || response.user.email.split('@')[0]
    };

    localStorage.setItem('accessToken', response.token);
    localStorage.setItem('user', JSON.stringify(fixedUser));

    setUser(fixedUser);
    return response;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    loading,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};