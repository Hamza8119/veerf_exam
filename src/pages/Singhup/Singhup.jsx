import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Singhup.css";
const Singhup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("كلمتا المرور غير متطابقتين");
      return;
    }

    // مؤقتًا (بدون backend)
    console.log({ name, email, password });

    navigate("/login"); // رجوع لصفحة login
  };

  return (
    <div className="login-container">
      <div className="login-right">
        <h1>Start turning your ideas into reality.</h1>
        <p>
          Create a free account and get full access to all features for 30 days.
          No credit card needed.
        </p>
        <div className="reviews">
          ⭐⭐⭐⭐⭐ <span>5.0 from 200+ reviews</span>
        </div>
      </div>
      <div className="login-left">
         <div className="login-box">
          <Link to="/login" className="back-arrow">→</Link><br /><br /><br /><br />
          <div className="logo"></div>
        <h2>Sign Up</h2>

        {error && <p className="error">{error}</p>}
        <p className="subtitle">Start your 30-day free trial.</p>

        <form onSubmit={handleSubmit}>
          <label>Name*</label>
          <input
            type="text"
            placeholder="Nom complet"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label>Email*</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label>Password*</label>
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <label>Confirm Password*</label>
          <input
            type="password"
            placeholder="Confirmer le mot de passe"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn-primary">
          Créer un compte</button>
          <button type="button" className="btn-google">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
              />
              Sign up with Google
            </button>
        </form>

        <p className="bottom-text">
         Do you have a account ? <Link to="/login">Login</Link>
        </p>
        </div>
      </div>
    </div>
  );
};

export default Singhup;
