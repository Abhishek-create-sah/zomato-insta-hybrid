import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/auth.css';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

const UserRegister = () => {
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

   const response =  await axios.post("http://localhost:3000/api/auth/user/register",{
      fullName : firstName + " " + lastName,
      email: email,
      password: password
    },{
      withCredentials: true
    })
    console.log(response.data);
    navigate("/")
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join us to explore delicious food</p>

        <form onSubmit={handleSubmit}>
          {/* Split Row: First Name & Last Name */}
          <div className="form-row">
            <div className="form-group half-width">
              <input 
                type="text" 
                name="firstName" 
                placeholder="First Name" 
                className="form-input" 
                required 
              />
            </div>
            <div className="form-group half-width">
              <input 
                type="text" 
                name="lastName" 
                placeholder="Last Name" 
                className="form-input" 
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <input 
              type="email" 
              name="email" 
              placeholder="Email" 
              className="form-input" 
              required
            />
          </div>
          <div className="form-group">
            <input 
              type="password" 
              name="password" 
              placeholder="Password" 
              className="form-input"
              required
            />
          </div>
          
          <button type="submit" className="auth-btn">Sign Up</button>
        </form>

        <div className="auth-links">
          <span>
            Already have an account? <Link to="/user/login" className="link-text">Login</Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;