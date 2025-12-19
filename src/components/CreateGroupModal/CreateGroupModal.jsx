import React, { useState } from "react";
import "./CreateGroupModal.css";

const COLORS = [
  "#6627d3ff",
  "#21d9e6ff",
  "#12ca1bc6",
  "#F19576",
  "#ec1e88ff",
  "#6691FF",
];

function CreateGroupModal({ onClose, onCreateGroup }) {
  const [groupName, setGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  const handleCreate = () => {
    if (groupName.trim() && selectedColor) {
      onCreateGroup(groupName.trim(), selectedColor);
      onClose();
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.className === "modal-overlay") {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <h2>Create New group</h2>

        <div className="form-group">
          <label>Group Name</label>
          <input
            type="text"
            placeholder="Enter group name"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            autoFocus
          />
        </div>

        <div className="form-group">
          <label>Choose colour</label>
          <div className="color-options">
            {COLORS.map((color) => (
              <div
                key={color}
                className={`color-circle ${
                  selectedColor === color ? "selected" : ""
                }`}
                style={{ "--bg-color": color }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>
        </div>

        <button
          className="create-btn"
          onClick={handleCreate}
          disabled={!groupName.trim() || !selectedColor}
        >
          Create
        </button>
      </div>
    </div>
  );
}

export default CreateGroupModal;
