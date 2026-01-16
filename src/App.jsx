import MobileView from "./components/global/MobileView.jsx";
import Home from "./pages/Home.jsx";
import Durar from "./pages/Durar.jsx";
import Interiro from "./pages/Interiro.jsx";

import { Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <>
      <MobileView />

      <Routes>
        <Route index element={<Home />} />
        <Route path="/durar" element={<Durar />} />
        <Route path="/interior" element={<Interiro />} />
      </Routes>
    </>
  );
}
