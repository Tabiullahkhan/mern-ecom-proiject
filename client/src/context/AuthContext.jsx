import { createContext, useState, useContext, useEffect } from 'react';
import axiosInstance, { setAccessToken as setAxiosToken } from '../api/axiosInstance';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const register = async (name, email, password) => {
    const { data } = await axiosInstance.post('/auth/register', { name, email, password });
    setUser({ _id: data._id, name: data.name, email: data.email, role: data.role });
    setAccessToken(data.accessToken);
    setAxiosToken(data.accessToken);
    return data;
  };

  const login = async (email, password) => {
    const { data } = await axiosInstance.post('/auth/login', { email, password });
    setUser({ _id: data._id, name: data.name, email: data.email, role: data.role });
    setAccessToken(data.accessToken);
    setAxiosToken(data.accessToken);
    return data;
  };

  const logout = async () => {
    await axiosInstance.post('/auth/logout');
    setUser(null);
    setAccessToken(null);
    setAxiosToken(null);
  };

  useEffect(() => {
    const tryRefresh = async () => {
      try {
        const { data } = await axiosInstance.post('/auth/refresh');
        setUser({ _id: data._id, name: data.name, email: data.email, role: data.role });
        setAccessToken(data.accessToken);
        setAxiosToken(data.accessToken);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    tryRefresh();
  }, []);

  return (
    <AuthContext.Provider value={{ user, accessToken, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);