import React from 'react';
import { AiFillHeart, AiOutlineComment, AiFillTags } from "react-icons/ai";
import { BsBookmarkFill } from "react-icons/bs";

// This component replicates the UI in the provided image
const VideoPostUI = () => {
  return (
    <div className="video-post-container">
      {/* Placeholder for the actual <video> tag */}
      <div className="video-placeholder-text">Video Content Area</div>

      {/* Right Side Action Bar (Likes, Comments, Saves) */}
      <div className="side-action-bar">
        <div className="action-item">
          <AiFillHeart className="action-icon" color="white" />
          <span className="action-count">Likes: 23</span>
        </div>

        <div className="action-item">
          {/* Using Bookmark icon as requested in reference image for "Save" */}
          <BsBookmarkFill className="action-icon" color="white" />
          <span className="action-count">Save: 23</span>
        </div>

        <div className="action-item">
          <AiOutlineComment className="action-icon" color="white" />
          <span className="action-count">Comment: 45</span>
        </div>
      </div>

      {/* Bottom Description and Button Area */}
      <div className="bottom-info-section">
        <div className="video-description">
          description goes here... #trending #product
        </div>
        <button className="visit-store-btn">
          visit store
        </button>
      </div>
    </div>
  );
};

export default VideoPostUI;