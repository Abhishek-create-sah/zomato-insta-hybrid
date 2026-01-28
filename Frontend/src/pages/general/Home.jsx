import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
// Importing icons
import { FaHeart, FaRegComment, FaRegBookmark, FaHome, FaBookmark } from "react-icons/fa"; 

import "../../styles/home.css";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const videoRefs = useRef(new Map());
  const containerRef = useRef(null);
  const location = useLocation(); // To highlight active nav item

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food", { withCredentials: true })
      .then((response) => {
        console.log(response.data)
        setVideos(response.data.foodItems);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const setVideosRef = (id) => (el) => {
    if (!el) {
      videoRefs.current.delete(id);
      return;
    }
    videoRefs.current.set(id, el);
  };

  async function likeVideo(item) {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/food/like/",
      { foodId: item._id },
      { withCredentials: true }
    );

    // FIX: Check response.data.isLiked (which we just added to backend)
    // If true, we increment. If false, we decrement.
    if (response.data.isLiked === true) {
      console.log("liked");
      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video._id === item._id
            ? { ...video, likeCount: video.likeCount + 1 }
            : video
        )
      );
    } else {
      console.log("Video unliked");
      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video._id === item._id
            ? { ...video, likeCount: video.likeCount - 1 }
            : video
        )
      );
    }
  } catch (err) {
    console.error("Like failed", err);
  }
}

// Inside your React Component
async function handleBookmark(item) {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/food/save/", // Make sure this route exists in your backend
      { foodId: item._id }, 
      { withCredentials: true }
    );

    console.log(response.data);

    if (response.data.isBookmarked === true) {
      console.log("Bookmarked!");
      // Update state: Set icon to filled, increment count
      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video._id === item._id
            ? { ...video, isBookmarked: true, saveCount: (video.saveCount || 0) + 1 }
            : video
        )
      );
    } else {
      console.log("Removed Bookmark");
      // Update state: Set icon to outline, decrement count
      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video._id === item._id
            ? { ...video, isBookmarked: false, saveCount: (video.saveCount || 0) - 1 }
            : video
        )
      );
    }

  } catch (error) {
    console.error("Error toggling bookmark:", error);
  }
}
  return (
    <div className="home-container">
      <div ref={containerRef} className="reels-feed">
        {videos.map((item) => (
          <section key={item._id} className="reel-item">
            {/* 1. The Video */}
            <video
              ref={setVideosRef(item._id)}
              className="reel-video"
              src={item.video}
              autoPlay
              muted
              loop
              playsInline
            />

            {/* 2. Overlay Layer */}
            <div className="reel-overlay">
              
              {/* Left Side: Description & Button */}
              <div className="reel-info">
                <h3 className="reel-title">Video</h3> {/* Placeholder title if needed */}
                <p className="reel-desc">{item.desc}</p>
                
                <Link to={`/food-partner/${item.foodPartner}`} className="visit-btn">
                   visit store
                </Link>
              </div>

              {/* Right Side: Action Buttons (Like, Save, Comment) */}
              <div className="reel-actions">
                
                {/* LIKE BUTTON */}
                <button 
                  className="action-btn" 
                  onClick={() => likeVideo(item)}
                >
                  <FaHeart className="action-icon" />
                  <span className="action-text">Likes: {item.likeCount || 0}</span>
                </button>

                {/* SAVE BUTTON */}
                <button 
                  className="action-btn" 
                  onClick={() => handleBookmark(item)}
                >
                  <FaRegBookmark className="action-icon" />
                  <span className="action-text">Save: {item.saveCount || 0}</span>
                </button>

                {/* COMMENT BUTTON */}
                <button 
                  className="action-btn" 
                  onClick={() => handleComment(item._id)}
                >
                  <FaRegComment className="action-icon" />
                  <span className="action-text">Comment: {item.comments || 0}</span>
                </button>
              </div>

            </div>
          </section>
        ))}
      </div>

      {/* 3. Bottom Navigation Bar */}
      <nav className="bottom-nav">
        <Link to="/" className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
          <FaHome className="nav-icon" />
          <span>home</span>
        </Link>

        <Link to="/save" className={`nav-item ${location.pathname === '/save' ? 'active' : ''}`}>
          <FaBookmark className="nav-icon" />
          <span>saved</span>
        </Link>
      </nav>
    </div>
  );
};

export default Home;