import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/auth.css';
import axios from 'axios';

const PartnerRegister = () => {
   const navigate = useNavigate();

   const handleSubmit = async (e) => {
    e.preventDefault();

   
    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;

    
      const response = await axios.post("http://localhost:3000/api/auth/food-partner/register", {
        name: businessName,
        contactName ,
        phone,
        email,
        password ,
        address ,
      }, { withCredentials: true })
      .then(response => {
        console.log(response.data);
        navigate("/create-food");

      }
    )
      .catch(error => {
        console.error("There was a error in registering" ,error);
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Partner sign up</h2>
        <p className="auth-subtitle">Grow your business with our platform.</p>
        
        <div className="auth-switch-nav">
            Switch: <Link to="/user/register" className="link-text">User</Link> • <span className="active-switch">Food partner</span>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Business Name */}
          <div className="form-group">
            <label className="form-label">BUSINESS NAME</label>
            {/* Added name="businessName" */}
            <input 
              type="text" 
              name="businessName" 
              placeholder="Tasty Bites" 
              className="form-input" 
              required 
            />
          </div>

          {/* Split Row: Contact Name & Phone */}
          <div className="form-row">
            <div className="form-group half-width">
              <label className="form-label">CONTACT NAME</label>
              {/* Added name="contactName" */}
              <input 
                type="text" 
                name="contactName" 
                placeholder="Jane Doe" 
                className="form-input" 
                required 
              />
            </div>
            <div className="form-group half-width">
              <label className="form-label">PHONE</label>
              {/* Added name="phone" */}
              <input 
                type="tel" 
                name="phone" 
                placeholder="+1 555 123 4567" 
                className="form-input" 
                required 
              />
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">EMAIL</label>
            {/* Added name="email" */}
            <input 
              type="email" 
              name="email" 
              placeholder="business@example.com" 
              className="form-input" 
              required 
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label">PASSWORD</label>
            {/* Added name="password" */}
            <input 
              type="password" 
              name="password" 
              placeholder="Create password" 
              className="form-input" 
              required 
            />
          </div>

          {/* Address with Helper Text */}
          <div className="form-group">
            <label className="form-label">ADDRESS</label>
            {/* Added name="address" */}
            <input 
              type="text" 
              name="address" 
              placeholder="123 Market Street" 
              className="form-input" 
              required 
            />
            <small className="helper-text">Full address helps customers find you faster.</small>
          </div>

          <button type="submit" className="auth-btn">Create Partner Account</button>
        </form>

        <div className="auth-links">
          <span>
            Already a partner? <Link to="/foodpartner/login" className="link-text">Sign in</Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default PartnerRegister;