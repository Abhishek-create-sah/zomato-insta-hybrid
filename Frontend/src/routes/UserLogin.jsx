import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/auth.css';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

const UserLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value ;
    const password = e.target.password.value ;

    const response =await axios.post("http://localhost:3000/api/auth/user/login",{
      email,
      password
    }, { withCredentials: true });

    console.log(response.data);
    navigate("/");
  }
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Login to order your favorite food</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group" >
            <input type="email" 
            name ="email"
            placeholder="Email" className="form-input" required />
          </div>
          <div className="form-group">
            <input type="password"
            name="password" placeholder="Password" className="form-input" required />
          </div>
          <button type="submit" className="auth-btn">Login</button>
        </form>

        <div className="auth-links">
          <span>
            New here? <Link to="/user/register" className="link-text">Create an account</Link>
          </span>
          <span className="divider">OR</span>
          <Link to="/food-partner/login" className="link-text">
            Login as Restaurant Partner
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;