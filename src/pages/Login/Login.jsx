import React, { useState } from 'react';
 import { useNavigate, Link } from "react-router-dom"; 
 import "./Login.css"; 
 const Login = () => { const navigate = useNavigate(); 
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");
   const [error, setError] = useState(""); 
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost/VEERFEXAM/traitement/traitement-login.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ email, password })
    });

    const text = await response.text();
    if (text === "success") {
      navigate("/dashboard");
    } else {
      setError(text);
    }
  } catch (err) {
    console.error("Fetch error:", err);
    setError("Erreur de connexion au serveur");
  }
};

     return ( <div className="login-container"> 
     <div className="login-left"> 
      <div className="login-box"> 
        <Link to="/singhup" className="back-arrow">←</Link><br /><br /><br /><br /><br /><br /> 
        <div className="logo"></div> 
        <h2>Login</h2>
         {error && <p className="error">{error}</p>} 
         <p className="subtitle">Start your 30-day free trial.</p> 
         <form onSubmit={handleSubmit}> 
          <label>Email*</label>
           <input 
           type="email"
            placeholder="Enter your email" 
            value={email} onChange={(e) => setEmail(e.target.value)} required /> 
            <label>Password*</label> 
            <input
             type="password" 
             placeholder="Create a password"
              value={password} onChange={(e) => setPassword(e.target.value)} required /> 
              <button type="submit" className="btn-primary"> Login </button> 
              <button type="button" className="btn-google"> 
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="google" /> 
                Sign up with Google </button>
                 </form> 
                 <p className="bottom-text"> Don’t have an account? <Link to="/singhup">Sign up</Link> </p>
                  </div> </div> <div className="login-right">
                     <h1>Start turning your ideas into reality.</h1>
                      <p> Create a free account and get full access to all features for 30 days. No credit card needed. </p>
                       <div className="reviews"> ⭐⭐⭐⭐⭐ <span>5.0 from 200+ reviews</span> </div>
                        </div>
                         </div>
                          );
                         }; 
                         export default Login;