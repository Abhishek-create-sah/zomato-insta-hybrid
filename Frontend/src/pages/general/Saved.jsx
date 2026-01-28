import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BsBookmarkFill, BsPlayFill } from "react-icons/bs";
import '../../styles/saved.css'; 

const Saved = () => {
  const [savedVideos, setSavedVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedVideos = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/food/save", { 
          withCredentials: true 
        });

        if (response.data.savedItems) {
          // Filter out nulls (in case a video was deleted but bookmark remains)
          // Map the nested 'food' object to a flat structure
          const formattedData = response.data.savedItems
            .filter(item => item.food !== null) 
            .map(item => ({
              id: item.food._id,
              description: item.food.description,
              videoUrl: item.food.videoUrl, 
              // Use thumbnail if available, else use videoUrl
              img: item.food.thumbnail || item.food.videoUrl, 
              views: item.food.views || 0,
            }));
            
          setSavedVideos(formattedData);
        }
      } catch (error) {
        console.error("Error fetching saved videos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedVideos();
  }, []);

  // Helper to play video on hover
  const handleMouseEnter = (e) => {
    e.target.play();
  };

  const handleMouseLeave = (e) => {
    e.target.pause();
    e.target.currentTime = 0; // Reset to start
  };

  if (loading) {
    return <div className="saved-loading">Loading Collection...</div>;
  }

  return (
    <div className="saved-container">
      
      {/* Header */}
      <div className="saved-header">
        <BsBookmarkFill className="saved-icon-large" />
        <h2>Saved Collection</h2>
      </div>

      {/* Content Grid */}
      <div className="saved-grid">
        {savedVideos.map((video) => (
          <div key={video.id} className="saved-item">
            <video 
              src={video.videoUrl} 
              className="saved-thumbnail"
              muted
              loop
              playsInline
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            />
            
            <div className="saved-overlay">
              <BsPlayFill /> {video.views}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {savedVideos.length === 0 && !loading && (
        <div className="saved-empty">
          <h3>No saved videos yet</h3>
          <p>Go explore and save your favorites!</p>
        </div>
      )}

    </div>
  );
};

export default Saved;