import { useState } from "react";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import Notes from "./pages/Notes.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<p>this is dash</p>} />
      <Route path="/notes" element={<Notes />} />
    </Route>,
  ),
);

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <RouterProvider router={router}>
        <MainLayout />
      </RouterProvider>
    </>
  );
}

export default App;
