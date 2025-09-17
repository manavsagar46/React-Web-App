import "./App.css"
// import Login from "./Components/AuthComponents/Login"
// import Register from "./Components/AuthComponents/Register"
// import ApplicationForm from "./Components/Controlled_Forms/ApplicationForm"
// import "./Components/Controlled_Forms/ApplicationFrom.css"

import { BrowserRouter, Route, Routes } from "react-router-dom"
import Mini_task from "./Components/MiniTask/mini_task"
import NavBarcontainer from "./Pages/NavBarcontainer"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Services from "./Pages/Services"
import Error from "./Pages/Error"
import Login from "./Components/AuthComponents/Login"
import Register from "./Components/AuthComponents/Register"


function App() {
 
  return (
    <>
      {/* <Register /> */}
      {/* <Login /> */}
      {/* <ApplicationForm /> */}
      {/* <Mini_task /> */}

   

    <BrowserRouter>
     <NavBarcontainer />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/services" element={<Services />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/*" element={<Error />}></Route>
      </Routes>
    </BrowserRouter>


    </>
  )
}

export default App
