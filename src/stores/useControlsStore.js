import { create } from "zustand";

const useControlsStore = create((set) => ({
  time: "day",
  currentScene: 0,
  isFilterOpen: false,

  openFilter: () => set({ isFilterOpen: true }),
  closeFilter: () => set({ isFilterOpen: false }),
  toggleOpenFilter: () =>
    set((state) => ({ isFilterOpen: !state.isFilterOpen })),
  changeTime: (time) => set({ time }),
  changeScene: (currentScene) => set({ currentScene }),
}));

export default useControlsStore;
