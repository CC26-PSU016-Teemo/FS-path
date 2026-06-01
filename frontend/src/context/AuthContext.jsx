import {
  createContext,
  useEffect,
  useState,
} from "react";

const AuthContext =
  createContext();

function AuthProvider({
  children
}) {

  const [
    isLoggedIn,
    setIsLoggedIn
  ] = useState(false);

  const [
    user,
    setUser
  ] = useState(null);

  const [
    loading,
    setLoading
  ] = useState(true);

  // =========================
  // Logout
  // =========================

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    setUser(null);

    setIsLoggedIn(false);

  };

  // =========================
  // Restore Session
  // =========================

  useEffect(() => {

    const fetchCurrentUser =
      async () => {

        try {

          const token =
            localStorage.getItem(
              "token"
            );

          if (!token) {

            setLoading(false);

            return;

          }

          const response =
            await fetch(
              "http://localhost:5000/api/auth/me",
              {
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                },
              }
            );

          const data =
            await response.json();

          // token invalid
          if (!response.ok) {

            logout();

            return;

          }

          setUser(data.user);

          setIsLoggedIn(true);

        } catch (error) {

          console.log(error);

          logout();

        } finally {

          setLoading(false);

        }

      };

    fetchCurrentUser();

  }, []);

  // =========================
  // Login
  // =========================

  const login = (
    userData
  ) => {

    setUser(userData);

    setIsLoggedIn(true);

  };

  return (

    <AuthContext.Provider
      value={{

        isLoggedIn,

        user,

        loading,

        setUser,

        login,

        logout,

      }}
    >

      {children}

    </AuthContext.Provider>

  );

}

export {

  AuthContext,

  AuthProvider,

};