import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/createFood.css";

const CreateFood = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const navigate = useNavigate();

  // Handle Video Selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      // Create a temporary URL to preview the video instantly
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !description || !videoFile) {
      alert("Please fill in all fields and upload a video.");
      return;
    }

    // Create Form Data to send to backend
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("video", videoFile);

    console.log("Form Submitted:", { name, description, videoFile });
    
    const response = await axios.post("http://localhost:3000/api/food",formData, {
      withCredentials:true ,
    })
    console.log(response.data);
    navigate("/");
  };

  return (
    <div className="create-food-container">
      <form className="form-card" onSubmit={handleSubmit}>
        
        <div className="form-header">
          <h2>Create New Post</h2>
          <p>Share your culinary masterpiece</p>
        </div>

        {/* Video Upload Section */}
        <div className="input-group">
          <label>Video Reel</label>
          <label htmlFor="video-upload" className="video-upload-box">
            {previewUrl ? (
              <video 
                src={previewUrl} 
                className="video-preview" 
                controls 
                autoPlay 
                muted 
              />
            ) : (
              <div className="upload-placeholder">
                <span className="upload-icon">📹</span>
                <span>Click to upload video</span>
              </div>
            )}
          </label>
          <input 
            id="video-upload" 
            type="file" 
            accept="video/*" 
            className="hidden-input"
            onChange={handleFileChange}
          />
        </div>

        {/* Name Input */}
        <div className="input-group">
          <label htmlFor="foodName">Dish Name</label>
          <input
            id="foodName"
            type="text"
            className="custom-input"
            placeholder="e.g. Spicy Ramen"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Description Input */}
        <div className="input-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            className="custom-input"
            placeholder="Tell us about the taste, ingredients, etc..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Submit Button */}
        <button type="submit" className="submit-btn">
          Post Food
        </button>

      </form>
    </div>
  );
};

export default CreateFood;