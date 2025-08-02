import React, { useEffect, useState } from "react";
import "./index.css"; // Optional: your styles

const NoteApp = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    const savedNotes = localStorage.getItem("my_notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("my_notes", JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = () => {
    if (!title.trim() || !description.trim()) return;

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
    };

    setNotes((prevNotes) => [...prevNotes, newNote]);
    setTitle("");
    setDescription("");
  };

  const handleDelete = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditDescription(note.description);
  };

  const handleSaveEdit = () => {
    if (!editTitle.trim() || !editDescription.trim()) return;

    const updatedNotes = notes.map((note) =>
      note.id === editingId
        ? { ...note, title: editTitle.trim(), description: editDescription.trim() }
        : note
    );

    setNotes(updatedNotes);
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
      <h2>📝 Notes App</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "100%",
          marginBottom: "10px",
          padding: "8px",
          fontSize: "16px",
        }}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{
          width: "100%",
          marginBottom: "10px",
          padding: "8px",
          height: "100px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={handleAddNote}
        style={{
          backgroundColor: "mediumseagreen",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Save Note
      </button>

      <h3>Your Notes</h3>
      {notes.length === 0 ? (
        <p>No notes saved yet.</p>
      ) : (
        notes.map((note) => (
          <div
            key={note.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "5px",
              padding: "10px",
              marginBottom: "10px",
              backgroundColor: "#f9f9f9",
            }}
          >
            {editingId === note.id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  style={{ width: "100%", marginBottom: "8px", padding: "6px" }}
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  style={{ width: "100%", padding: "6px", height: "80px" }}
                />
                <button
                  onClick={handleSaveEdit}
                  style={{
                    backgroundColor: "dodgerblue",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                    marginRight: "10px",
                    marginTop: "6px",
                    cursor: "pointer",
                  }}
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  style={{
                    backgroundColor: "#aaa",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                    marginTop: "6px",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <h4>{note.title}</h4>
                <p>{note.description}</p>
                <button
                  onClick={() => handleEdit(note)}
                  style={{
                    backgroundColor: "#f0ad4e",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                    marginRight: "10px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(note.id)}
                  style={{
                    backgroundColor: "#d9534f",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default NoteApp;
