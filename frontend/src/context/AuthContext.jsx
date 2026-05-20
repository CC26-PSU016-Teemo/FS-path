import {
  createContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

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
  // Restore session
  // =========================

  useEffect(() => {

    const fetchCurrentUser =
      async () => {

        const token =
          localStorage.getItem(
            "token"
          );

        // tidak ada token
        if (!token) {

          setLoading(false);

          return;
        }

        try {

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

          if (response.ok) {

            setUser(data.user);

            setIsLoggedIn(true);
          }

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchCurrentUser();

  }, []);

  // =========================

  const login = (userData) => {

    setIsLoggedIn(true);

    setUser(userData);
  };

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    setIsLoggedIn(false);

    setUser(null);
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