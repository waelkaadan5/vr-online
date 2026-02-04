import { create } from "zustand";

const useMapStore = create((set) => ({
  isMapOpen: false,
  openMap: () => set({ isMapOpen: true }),
  closeMap: () => set({ isMapOpen: false }),
}));

export default useMapStore;
