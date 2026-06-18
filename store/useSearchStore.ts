import Search from "@/classes/Search";
import { SearchFormType } from "@/components/MainPanel/AsideNavSearch";
import { create } from "zustand";

type SearchData = {
  parameters: SearchFormType,
  searchData: Search | null
}
type SetSearchAction = {
  setSearchParameters: (object: SearchFormType) => void
  setSearchData: (object: Search | null) => void
}
const useSearchStore = create<SearchData & SetSearchAction>((set, get) => ({
  parameters: {
    search: '',
    type: null,
    year: null,
  },
  searchData: null,
  setSearchData: (object) => set(() => ({ searchData: object })),
  setSearchParameters: (parameters) => set(() => ({ parameters }))
}))
export default useSearchStore
