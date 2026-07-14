import { createContext, useContext, useState, useEffect } from "react";

const NotesContext = createContext();

const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);

  const addNote = ({ title, text, tags }) => {
    setNotes((prevNotes) => [
      ...prevNotes,
      { id: Date.now(), title, text, tags, lastUpdated: Date.now() },
    ]);
  };

  const updateNotes = (updatedNote) => {
    setNotes((prevNotes) =>
      prevNotes?.map((note) =>
        note.id === updatedNote.id ? updatedNote : note,
      ),
    );
  };

  const deleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter(note.id !== id));
  };

  const getNotes = () => {
    const notes = localStorage.getItem("notes");
    setNotes(notes ? JSON.parse(notes) : [1, 2, 3]);
  };
  useEffect(() => {
    const getNotes = () => {
      const notes = localStorage.getItem("notes");
      setNotes(notes ? JSON.parse(notes) : []);
    };
    getNotes();
  }, []);

  return (
    <NotesContext.Provider value={{ notes, addNote, updateNotes, deleteNote }}>
      {children}
    </NotesContext.Provider>
  );
};

const useNotes = () => useContext(NotesContext);

export default NotesProvider;
export { useNotes };
