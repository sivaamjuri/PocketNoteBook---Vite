import React from "react";
import "./EmptyState.css";
import imagePath from "../../assets/mainchatimage.png";

function EmptyState() {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <img src={imagePath} alt="Pocket Notes" className="welcome-image" />
        <h1>Pocket Notes</h1>
        <p>
          Send and receive messages without keeping your phone online.
          <br />
          Use Pocket Notes on up to 4 linked devices and 1 mobile phone
        </p>
        <div className="encryption-badge">🔒 end-to-end encrypted</div>
      </div>
    </div>
  );
}

export default EmptyState;
