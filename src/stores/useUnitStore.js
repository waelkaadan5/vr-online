import { create } from "zustand";

const useUnitStore = create((set) => ({
  isFormOpen: false,
  isGalleryOpen: false,
  is3dOpen: false,
  unit: "",

  closeForm: () => set({ isFormOpen: false }),
  openForm: () => set({ isFormOpen: true }),
  closeGallery: () => set({ isGalleryOpen: false }),
  openGallery: () => set({ isGalleryOpen: true }),
  close3D: () => set({ is3dOpen: false }),
  open3D: () => set({ is3dOpen: true }),
  setUnit: (id) => set({ unit: id }),
  closeAll: () =>
    set({ isFormOpen: false, isGalleryOpen: false, is3dOpen: false }),
}));

export default useUnitStore;
