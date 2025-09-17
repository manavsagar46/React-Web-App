import React, { useRef, useState } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { Link } from "react-router-dom";

const Register = () => {

  let [isVisibleP, setIsVisibleP] = useState(false);
  let [isVisibleCP, setIsVisibleCP] = useState(false);
  let usernameref = useRef();
  let emailref = useRef();
  let passwordref = useRef();
  let cnfpassowordref = useRef();

  function handleSubmit(e){
    e.preventDefault();
    let payload;

    if(passwordref.current.value === cnfpassowordref.current.value){
      payload = {
        username : usernameref.current.value,
        email : emailref.current.value,
        password : passwordref.current.value,
        cnfPassword : cnfpassowordref.current.value,
      }

      let jsonPayload = JSON.stringify(payload);
      localStorage.setItem("UserData", jsonPayload);

      usernameref.current.value = ""
      emailref.current.value = ""
      passwordref.current.value = ""
      cnfpassowordref.current.value = ""


    }else{
      alert("Password and Confirm Password must be same")
    }
    // console.log(payload);
  } 

  
  return (
    <section id="mainBlock">
      <article className="formContainer">
        <header>
          <p style={{ fontSize: "32px", fontWeight: 500, textAlign:"center" }}>Register</p>
        </header>
        <main>
          <form action="" className="form" onSubmit={handleSubmit}>
            <div className="form-block">
              <label htmlFor="username">Username</label>
              <input type="text" name="username" ref={usernameref}/>
            </div>
            <div className="form-block">
              <label htmlFor="useremail">Email</label>
              <input type="email" name="useremail" ref={emailref} />
            </div>
            <div className="form-block">
              <label htmlFor="password">Password</label>
              <input type={isVisibleP ? "text" : "password"} name="password" ref={passwordref} />
              <span className="eyeIcon" onClick={() => setIsVisibleP(!isVisibleP)}>
                {isVisibleP ? <IoEyeOff /> : <IoEye /> }
              </span>
            </div>
            <div className="form-block">
              <label htmlFor="cnfpassowrd">Confirm Password</label>
              <input type={isVisibleCP ? "text" : "password"} name="cnfpassword" ref={cnfpassowordref}/>
              <span className="eyeIcon" onClick={() => setIsVisibleCP(!isVisibleCP)}>
                {isVisibleCP ? <IoEyeOff /> : <IoEye /> }
              </span>
            </div>
            <button className="submitbtn">Submit</button>
          </form>
        </main>
        <footer>
          <p>
            Aleady have an account? <Link to="/login">Login</Link>
          </p>
        </footer>
      </article>
    </section>
  );
};

export default Register;
