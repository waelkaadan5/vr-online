import { createContext, useState } from "react";

export const VistaContext = createContext();

export function VistaProvider({ children }) {
  const [openMap, setOpenMap] = useState(false);
  const [openView, setOpenView] = useState(false);
  return (
    <VistaContext.Provider
      value={{ openMap, openView, setOpenMap, setOpenView }}
    >
      {children}
    </VistaContext.Provider>
  );
}
