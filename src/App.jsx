import MobileView from "./components/global/MobileView.jsx";
import Home from "./pages/Home.jsx";
import Durar from "./pages/Durar.jsx";

import { Route, Routes } from "react-router-dom";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    sessionStorage.setItem("visited_durar", "true");
  });
  return (
    <>
      <MobileView />

      <Routes>
        <Route index element={<Home />} />
        <Route path="/durar" element={<Durar />} />
      </Routes>
    </>
  );
}
