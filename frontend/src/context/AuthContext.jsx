import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('smart_career_token') || '');
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('smart_career_user');
    return raw ? JSON.parse(raw) : null;
  });

  const login = (data) => {
    localStorage.setItem('smart_career_token', data.token);
    localStorage.setItem('smart_career_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('smart_career_token');
    localStorage.removeItem('smart_career_user');
    setToken('');
    setUser(null);
  };

  const value = useMemo(() => ({ token, user, login, logout }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
