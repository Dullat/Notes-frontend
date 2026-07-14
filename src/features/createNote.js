const createNote = ({ title, text }) => {
  return {
    title: title || "",
    text: text || "",
    links: "",
  };
};

export default createNote;
