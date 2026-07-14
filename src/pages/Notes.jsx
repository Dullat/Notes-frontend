import { useState, useEffect } from "react";
import { useNotes } from "@/context/NotesContext.jsx";
import { Note } from "../components/Note.jsx";
import { NoteForm } from "../components/NoteForm.jsx";
const Notes = () => {
  const [refresh, setRefresh] = useState(true);

  const { notes } = useNotes();
  console.log(
    [...notes]
      .sort((a, b) => b.lastUpdated - a.lastUpdated)
      .map((n) => n.title),
  );
  return (
    <main className="flex flex-wrap gap-4">
      <NoteForm />
      {[...notes]
        .sort((a, b) => b.lastUpdated - a.lastUpdated)
        .map((note) => (
          <Note key={note.id} note={note} />
        ))}
    </main>
  );
};

export default Notes;
