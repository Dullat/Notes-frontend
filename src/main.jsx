import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import App from "./App.jsx";
import NotesProvider from "@/context/NotesContext";

createRoot(document.getElementById("root")).render(
  <NotesProvider>
    <TooltipProvider>
      <App />
    </TooltipProvider>
  </NotesProvider>,
);
