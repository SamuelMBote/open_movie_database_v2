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
  setPage: (page: number) => void
}
const useSearchStore = create<SearchData & SetSearchAction>((set) => ({
  parameters: {
    search: '',
    type: null,
    year: null,
    page: 1
  },
  searchData: null,
  setSearchData: (object) => set(() => ({ searchData: object })),
  setSearchParameters: (parameters) => set({ parameters, searchData: null }),
  setPage: (page) => set((state) => {
    if (state.parameters.page === page) return state
    return { parameters: { ...state.parameters, page: page }, searchData: null }
  })

}))
export default useSearchStore
