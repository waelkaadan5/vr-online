import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { BrowserRouter } from "react-router-dom";
import { MenusProvider } from "./context/MenusProvider.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();

const setVh = () => {
  document.documentElement.style.setProperty(
    "--vh",
    `${window.innerHeight * 0.01}px`,
  );
};

window.addEventListener(
  "wheel",
  function (e) {
    if (e.ctrlKey) {
      e.preventDefault();
    }
  },
  { passive: false },
);

setVh();
window.addEventListener("resize", setVh);
document.addEventListener("fullscreenchange", setVh);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/">
      <ToastContainer stacked />
      <MenusProvider>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </MenusProvider>
    </BrowserRouter>
  </StrictMode>,
);
