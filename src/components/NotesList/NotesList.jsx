import React, { useState, useRef, useEffect } from "react";
import "./NotesList.css";

function NotesList({ group, onAddNote, onBack }) {
  const [noteText, setNoteText] = useState("");
  const notesEndRef = useRef(null);

  const scrollToBottom = () => {
    notesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [group.notes]);

  const getInitials = (name) => {
    const words = name.trim().split(" ");
    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase();
    }
    return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const day = d.getDate();
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const formatTime = (date) => {
    const d = new Date(date);
    let hours = d.getHours();
    const minutes = d.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes} ${ampm}`;
  };

  const handleSubmit = () => {
    if (noteText.trim()) {
      onAddNote(group.id, noteText);
      setNoteText("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="notes-view">
      <div className="notes-header">
        <div
          className="notes-header-avatar"
          style={{ "--bg-color": group.color }}
        >
          {getInitials(group.name)}
        </div>
        <h2>{group.name}</h2>
        <button className="close-btn" onClick={onBack}>
          ✕
        </button>
      </div>

      <div className="notes-content">
        {group.notes.map((note) => (
          <div key={note.id} className="note-item">
            <div className="note-text">{note.text}</div>
            <div className="note-timestamp">
              <span className="note-date">{formatDate(note.timestamp)}</span>
              <span className="note-bullet">•</span>
              <span className="note-time">{formatTime(note.timestamp)}</span>
            </div>
          </div>
        ))}
        <div ref={notesEndRef} />
      </div>

      <div className="notes-input-container">
        <textarea
          placeholder="Enter your text here..........."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button
          className="send-btn"
          onClick={handleSubmit}
          disabled={!noteText.trim()}
        >
          ➤
        </button>
      </div>
    </div>
  );
}

export default NotesList;
