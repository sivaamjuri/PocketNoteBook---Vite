import React, { useState } from "react";
import "./GroupNavigator.css";
import CreateGroupModal from "../CreateGroupModal/CreateGroupModal.jsx";

function GroupNavigator({ groups, selectedGroup, onGroupSelect, onAddGroup }) {
  const [showModal, setShowModal] = useState(false);

  const getInitials = (name) => {
    const words = name.trim().split(" ");
    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase();
    }
    return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>Pocket Notes</h1>
      </div>

      <div className="groups-list">
        {groups.map((group) => (
          <div
            key={group.id}
            className={`group-item ${
              selectedGroup?.id === group.id ? "active" : ""
            }`}
            onClick={() => onGroupSelect(group)}
          >
            <div className="group-avatar" style={{ "--bg-color": group.color }}>
              {getInitials(group.name)}
            </div>
            <div className="group-name">{group.name}</div>
          </div>
        ))}
      </div>

      <button className="add-group-btn" onClick={() => setShowModal(true)}>
        +
      </button>

      {showModal && (
        <CreateGroupModal
          onClose={() => setShowModal(false)}
          onCreateGroup={onAddGroup}
        />
      )}
    </div>
  );
}

export default GroupNavigator;
