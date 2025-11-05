import { create } from "zustand";

const useAppearanceStore = create((set) => ({
  fontFamily: "",
  interfaceKit: {},
  setFontFamily: (fontFamily) =>
    set((state) => ({
      ...state,
      fontFamily,
    })),
  setInterfaceKit: (interfaceKit) =>
    set((state) => ({
      ...state,
      interfaceKit,
    })),
}));

export default useAppearanceStore;
