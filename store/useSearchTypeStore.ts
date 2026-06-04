import ESearchType from "@/enums/ESearchType";
import ISearchType from "@/interfaces/Data/ISearchType";
import search_types from "@/utils/search_types";
import { create } from "zustand";
type SetSearchType = {
  setSearchType: (value: ESearchType) => void
}
const useSearchTypeStore = create<ISearchType & SetSearchType>(set => ({
  value: search_types[0].value,
  text: search_types[0].text,
  setSearchType: (value: ESearchType) => set(() => ({
    value,
    text: search_types.find(item => item.value === value)?.text || search_types[0].text,
  })),
}))
export default useSearchTypeStore
