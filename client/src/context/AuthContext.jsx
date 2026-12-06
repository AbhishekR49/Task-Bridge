import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../services/authService";

import apiClient, {
  setAccessToken,
  registerAuthFailureHandler,
} from "../services/apiClient";

import { AuthContext } from "./authContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      try {
        const response = await apiClient.post("/auth/refresh");
        setAccessToken(response.data.accessToken);

        const userResponse = await getCurrentUser();
        if (isMounted) setUser(userResponse.user);
      } catch {
        setAccessToken(null);
        if (isMounted) setUser(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    registerAuthFailureHandler(() => {
      setAccessToken(null);
      setUser(null);
      navigate("/login", { replace: true });
    });

    return () => registerAuthFailureHandler(() => {});
  }, [navigate]);

  const login = async (credentials) => {
    const response = await loginUser(credentials);
    setAccessToken(response.accessToken);
    setUser(response.user);
    return response;
  };

  const logout = async () => {
    let logoutNotice = "You have been signed out successfully.";

    try {
      await logoutUser();
    } catch (error) {
      console.error("Server sign-out could not be confirmed:", error);
      logoutNotice =
        "You have been signed out on this device, but the server could not confirm the session was closed. Check your connection before signing in again.";
    } finally {
      setAccessToken(null);
      setUser(null);
      navigate("/login", {
        replace: true,
        state: { logoutNotice },
      });
    }
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: Boolean(user),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
