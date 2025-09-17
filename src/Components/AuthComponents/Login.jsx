import { useContext, useState } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";
import AuthContext, { AuthContextApi } from "../../Pages/AuthContext/AuthContext";

const Login = () => {
    let {popUp, setPopUp} = useContext(AuthContextApi)
    let [isVisibleP, setIsVisibleP] = useState(false);


  return (
    <section id="mainBlock">
      <article className="formContainer" 
        style={{scale:popUp ? "1" : "0", transition: "all 1s"}}
      >
        <header>
          <p style={{ fontSize: "32px", fontWeight: 500, textAlign: "center" }}>
            Login
          </p>
        </header>
        <main>
          <form action="" className="form">
            <div className="form-block">
              <label htmlFor="useremail">Email</label>
              <input type="email" name="useremail" />
            </div>
            <div className="form-block">
              <label htmlFor="password">Password</label>
              <input type={isVisibleP ? "text" : "password"} name="cnfpassword" />
              <span className="eyeIcon" onClick={() => setIsVisibleP(!isVisibleP)}>
                {isVisibleP ? <IoEyeOff /> : <IoEye /> }
              </span>
            </div>
            <button className="submitbtn">Login</button>
          </form>
        </main>
        <footer>
          <p>
            Don't have an account? <a href="/register">Signup</a>
          </p>
        </footer>
      </article>
    </section>
  );
};

export default Login;
