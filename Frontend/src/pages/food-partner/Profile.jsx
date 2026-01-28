import React, { useState, useEffect } from 'react';
import '../../styles/profile.css';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
  // We extract 'id' directly. We do NOT define 'params'.
  const { id } = useParams(); 

  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
   
    // 2. Fetch data
    axios.get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
      .then(response => {
        console.log("Data received:", response.data);
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.videos || []);
      })
      .catch(error => {
        console.error("Error fetching profile:", error);
      });
  }, [id]); 

  if (!profile) return <div style={{color:'white', padding:'20px'}}>Loading...</div>;

  return (
    <div className="profile-container">
      <header className="profile-header">
       <div className="profile-image-container">
  <img 
    className="profile-image" 
    src={profile?.profileImage || "https://images.pexels.com/photos/4348791/pexels-photo-4348791.jpeg"} 
    alt="Profile"
    style={{ objectFit: 'cover' }} 
  />
</div>
        <div className="profile-info">
          <div className="profile-info-block">
            {profile?.name}
          </div>
          <div className="profile-info-block">
            {profile?.address}
          </div>
        </div>
      </header>

      <section className="profile-stats">
        <div className="stat-item">
          <span className="stat-value">{profile?.totalMeals || 0}</span>
          <span className="stat-label">total meals</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{profile?.customersServed || 0}</span>
          <span className="stat-label">customer serve</span>
        </div>
      </section>

      <hr/>

      <section className="video-grid">
        {videos.map((v) => (
          <div key={v._id || v.id} className="video-item">
             <video 
               src={v.video} 
               muted 
               style={{width:'100%', height:'100%', objectFit:'cover'}}
             />
          </div>
        ))}
      </section>
    </div>
  );
};

export default Profile;