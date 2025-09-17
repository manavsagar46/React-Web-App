import { createContext, useEffect, useState } from "react";

export let AuthContextApi = createContext(null);

const AuthContext = ({ children }) => {
  let [popUp, setPopUp] = useState(false);
  let [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    let data = localStorage.getItem("UserData");
    if (data) {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <AuthContextApi.Provider
      value={{ popUp, setPopUp, isLoggedIn, setIsLoggedIn }}
    >
      {children}
    </AuthContextApi.Provider>
  );
};

export default AuthContext;
