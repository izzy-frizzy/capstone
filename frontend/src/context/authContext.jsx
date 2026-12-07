import { createContext, useContext, useState } from 'react';
import { api, getToken, getUser, saveSession, clearSession } from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Start from the saved login, so the user is logged in on the very first render
  const [user, setUser] = useState(getToken() ? getUser() : null);

  const logout = () => {
    clearSession();
    setUser(null);
  };

  const authenticate = async (path, body) => {
    const data = await api(path, { method: 'POST', body });
    saveSession(data);
    setUser(data.user);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        logout,
        login: (email, password) => authenticate('/auth/login', { email, password }),
        register: (name, email, password) => authenticate('/auth/register', { name, email, password }),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);