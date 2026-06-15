import FullMovie from "@/classes/FullMovie";
import { create } from "zustand";
type NotFound = {
  active: boolean,
  setNotFound: (value: boolean) => void
}
const useNotFound = create<NotFound>((set) => ({
  active: false,

  setNotFound: (value) => set({ active: value })
}));

export default useNotFound;
