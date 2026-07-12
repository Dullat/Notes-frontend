import { useState, useEffect } from "react";
import { Note } from "../components/Note.jsx";
const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [refresh, setRefresh] = useState(true);

  useEffect(() => {
    const getNotes = () => {
      const notes = localStorage.getItem("notes");
      setNotes(notes ? JSON.parse(notes) : [1, 2, 3]);
    };

    getNotes();
  }, [refresh]);

  return (
    <main>
      {notes.map((note) => (
        <Note />
      ))}
    </main>
  );
};

export default Notes;
