import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/auth.css';
import axios from 'axios';

const PartnerLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // These lines require name="email" and name="password" in the inputs below
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post("http://localhost:3000/api/auth/food-partner/login", {
        email,
        password
      }, { withCredentials: true });

      console.log(response.data);
      navigate("/create-food");
    } catch (error) {
      console.error(error);
      alert("Login Failed");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Partner Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            {/* Added name="email" */}
            <input 
              type="email" 
              name="email" 
              placeholder="Business Email" 
              className="form-input" 
              required 
            />
          </div>
          <div className="form-group">
            {/* Added name="password" */}
            <input 
              type="password" 
              name="password" 
              placeholder="Password" 
              className="form-input" 
              required 
            />
          </div>
          <button type="submit" className="auth-btn">Partner Login</button>
        </form>
        <div className="auth-links">
          <span>
            New Partner? <Link to="/food-partner/register" className="link-text">Register</Link>
          </span>
          <span className="divider">OR</span>
          <Link to="/user/login" className="link-text">Login as User</Link>
        </div>
      </div>
    </div>
  );
};

export default PartnerLogin;