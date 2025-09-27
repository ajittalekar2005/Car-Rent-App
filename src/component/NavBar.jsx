import React from 'react'
import '../css/NavBar.css'
import { Link ,Route,Routes} from 'react-router-dom'
import Home from './Home'
import DashBord from './DashBord'
import AddCar from './AddCar'
import MyBooking from './MyBooking'
import Login from './Login'
import Car from './Car'
import SignUp from './SignUp'
import { useRef } from 'react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useState } from 'react';
function NavBar() {

  let flag = false;
  const nameref = useRef(null);
  const location = useLocation();
  const [isSignedIn, setIsSignedIn] = useState(false);

  const [status, setStatus] = useState(
    JSON.parse(localStorage.getItem("username"))
  );
      

  useEffect(() => {
    
      if (status?.username !== "null") {
        nameref.current.textContent = "Log Out";
        

      } else {
        nameref.current.textContent = "Sign In";
        
      }

    
  }, [status]);
  
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("username"));
    setStatus(storedUser);
   
  }, [location]);


  

 
  return (
    <>
      <div className="navbar-container">
        <div className="navbar-left">
          🏠CarREntal
        </div>
        <div className="navbar-center">
          <Link className="navbar-link" to="/">Home</Link> 
          <Link className="navbar-link" to="/car">Car</Link> 
          <Link className="navbar-link" to="/mybooking">My Booking</Link>
          <Link className="navbar-link" to="/addCar">Add Car</Link>
         
        </div>
       
        <div className="navbar-right">
          <div className="nav-image">image</div>
          <Link className="navbar-link" to="/dashbord">Dash bord</Link>
        </div>
        <div className="navbar-login">
          <Link className="navbar-link"  ref={nameref} to={isSignedIn ? "/" : "/login"} onClick={()=>setIsSignedIn(!isSignedIn)}>Sign In</Link>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/car" element={<Car/>} />
        <Route path="/mybooking" element={<MyBooking/>} />
        <Route path="/addCar" element={<AddCar/>} />
        <Route path="/dashbord" element={<DashBord/>} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />       
      </Routes>
    </>
  )
}

export default NavBar
