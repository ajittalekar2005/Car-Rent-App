import React from 'react'
import styles from '../css/login.module.css'
import { useNavigate } from 'react-router-dom'
import { useGSAP } from '@gsap/react';
import gsap from "gsap";
import { useRef } from 'react';
import { useState } from 'react';
function Login() {

  const currentRef = useRef(null);
  const currentRef2 = useRef(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const[user,setUser] = useState("null");
  const navigate = useNavigate();
   useGSAP(() => {
      const t = gsap.timeline();
        gsap.from(".login-container",{
            x:200,
            opacity:0,
            ease:"power3.out"
        })
         t.from(".input-value",{
            x:200,
             opacity:0,
            ease:"power3.out",
            stagger:0.1
      })
      t.from(currentRef.current,{
            y:-200,
            opacity:0,
            ease:"power3.out"
      })
      t.from(currentRef2.current,{
        y:200,
        opacity:0,
        ease:"power3.out"
    })
     gsap.from(".create-account",{
      x:-500,
      opacity:0,
      ease:"power3.out"
    })
})
const handleLogin = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=(?:.*[A-Za-z]){2,})(?=(?:.*\d){2,}).+$/;
    
   
    if (emailRegex.test(email) && passwordRegex.test(password)) {
       fetch("http://localhost:8585/Car-Rent/UserInfo", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            userPassword: password,
            userEmail: email,
            check: "login"
          })
        })
        .then(res=>res.json())
        .then(data=>{
            if(data.status == "true") {
               setUser(email)
              navigate("/")
            } else{
               alert("user can not exist")
            }
        })
        .catch(err=>console.error("error ",err))
    }
    if (!passwordRegex.test(password)) {
      alert("Password must contain at least 2 letters and 2 numbers");
      return;
    }
    if(!emailRegex.test(email)){
      alert("Enter valid email");
    }

 
}
 

localStorage.setItem(
  "username",
  JSON.stringify({ username: user.replace(/@gmail\.com$/, "") })
);


  return (
    <div className={styles.login}>
      <div className={`${styles['login-container']} login-container`}>
        <div className={styles['login-name']}>
          <div className={styles.user} ref={currentRef}>Welcome</div>
          <div className={styles.sign} ref={currentRef2}>Back</div>
        </div>
        <form action="">
          
        <div className={styles['input-field']}>
          <div className={`${styles['input-value']} input-value`}>
            <label htmlFor="email" className={styles.name}>Email</label>
            <input 
              type="email" 
              id="email" 
              className={styles.value} 
              placeholder='Enter your email'
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div className={`${styles['input-value']} input-value`}>
            <label htmlFor="password" className={styles.name}>Password</label>
            <input 
              type="password" 
              id="password" 
              placeholder="Enter your password" 
              className={styles.value}
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        
        <div className={styles['hav-account']}>
          <div>Don't have an account?</div>
          <div 
            className={styles.click} 
            onClick={() => navigate("/signup")}
          >
            Sign up here
          </div>
        </div>
        
        <button type="submit" className={`${styles['create-account']} create-account`} onClick={handleLogin}>
          Login
        </button>
        </form>
      </div>
    </div>
  )
}

export default Login
