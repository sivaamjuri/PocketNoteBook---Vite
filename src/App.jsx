import React, { useState } from "react";
import "./App.css";
import GroupNavigator from "./components/GroupNavigator/GroupNavigator.jsx";
import NotesList from "./components/NotesList/NotesList.jsx";
import EmptyState from "./components/EmptyState/EmptyState.jsx";

function App() {
  const sampleGroups = [
    {
      id: 0,
      name: "My Notes",
      color: "#43E6FC",
      notes: [
        {
          id: 1,
          text: "Welcome to Pocket Notes! Start adding your personal notes here.",
          timestamp: new Date("2025-12-19"),
        },
        {
          id: 2,
          text: "You can organize your notes by creating different groups and adding colors to them.",
          timestamp: new Date("2025-12-19"),
        },
      ],
    },
    {
      id: 1,
      name: "Python",
      color: "#B38BFA",
      notes: [
        {
          id: 101,
          text: "Python is a high-level programming language known for its simplicity and readability.",
          timestamp: new Date("2025-12-19"),
        },
        {
          id: 102,
          text: "Key features: dynamic typing, automatic memory management, and extensive standard library.",
          timestamp: new Date("2025-12-19"),
        },
      ],
    },
    {
      id: 2,
      name: "Java",
      color: "#FF79F2",
      notes: [
        {
          id: 201,
          text: "Java is an object-oriented programming language widely used for building enterprise applications.",
          timestamp: new Date("2025-12-19"),
        },
        {
          id: 202,
          text: "Java motto: Write Once, Run Anywhere (WORA) - platform independent compilation.",
          timestamp: new Date("2025-12-19"),
        },
      ],
    },
  ];

  const [groups, setGroups] = useState(sampleGroups);
  const [selectedGroup, setSelectedGroup] = useState(null);

  const addGroup = (groupName, color) => {
    const newGroup = {
      id: Date.now(),
      name: groupName,
      color: color,
      notes: [],
    };
    setGroups([...groups, newGroup]);
  };

  const addNote = (groupId, noteText) => {
    const updatedGroups = groups.map((group) => {
      if (group.id === groupId) {
        const newNote = {
          id: Date.now(),
          text: noteText,
          timestamp: new Date(),
        };
        return { ...group, notes: [...group.notes, newNote] };
      }
      return group;
    });
    setGroups(updatedGroups);

    if (selectedGroup && selectedGroup.id === groupId) {
      const updatedSelectedGroup = updatedGroups.find((g) => g.id === groupId);
      setSelectedGroup(updatedSelectedGroup);
    }
  };

  return (
    <div className="app">
      <GroupNavigator
        groups={groups}
        selectedGroup={selectedGroup}
        onGroupSelect={setSelectedGroup}
        onAddGroup={addGroup}
      />
      {selectedGroup ? (
        <NotesList
          group={selectedGroup}
          onAddNote={addNote}
          onBack={() => setSelectedGroup(null)}
        />
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

export default App;
