import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContextApi } from "./AuthContext/AuthContext";

const NavBarcontainer = () => {
  let { popUp, setPopUp, isLoggedIn, setIsLoggedIn } =
    useContext(AuthContextApi);

  function logout() {
    localStorage.removeItem("UserData");
    setIsLoggedIn(false);
  }

  return (
    <section>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          height: "8vh",
        }}
      >
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/contact"}>Contact</Link>
        <Link to={"/services"}>Services</Link>
        {isLoggedIn ? (
          <Link onClick={logout}>Logout</Link>
        ) : (
          <>
            <Link to={"/login"} onClick={() => setPopUp(!popUp)}>
              Login
            </Link>
            <Link to={"/register"}>Register</Link>
          </>
        )}
      </nav>
      <hr />
    </section>
  );
};

export default NavBarcontainer;
