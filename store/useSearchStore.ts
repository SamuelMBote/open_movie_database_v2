import ESearchType from "@/enums/ESearchType";
import ISearchType from "@/interfaces/Data/ISearchType";
import IIDTitleParameters from "@/interfaces/Parameters/IIDTitleParameters";
import ISearchParameters from "@/interfaces/Parameters/ISearchParameters";
import search_types from "@/utils/search_types";
import { create } from "zustand";
type SetSearchTypeAction = {
  setSearchType: (value: ESearchType) => void
}
type SearchData = {
  searchType: ISearchType,
  parameters: Partial<IIDTitleParameters & ISearchParameters>
  searchString: string
}
type SetSearchAction = {
  setSearchParameters: (value: SearchData['parameters']) => void
  setSearchString: (value: string) => void
}




const useSearchStore = create<SearchData & SetSearchAction & SetSearchTypeAction>((set, get) => ({
  searchType: { value: search_types[0].value, text: search_types[0].text },
  searchString: '',
  parameters: {},
  setSearchString: (value: string) => set(() => ({
    searchString: value
  })),
  setSearchType: (value: ESearchType) => set(() => ({
    searchType: {
      value: value,
      text: search_types.find(item => item.value === value)?.text || search_types[0].text,
    }
  })),
  setSearchParameters: (object: Partial<IIDTitleParameters & ISearchParameters>) => set((state) => {
    const teste = {}
    if (state.searchType.value === ESearchType.FULL) {
      state.parameters.s = state.searchString
    } else if (state.searchType.value === ESearchType.BY_TITLE) {
      state.parameters.t = state.searchString

    } else if (state.searchType.value === ESearchType.BY_ID) {
      state.parameters.i = state.searchString
    }
    return teste
  })
}))
export default useSearchStore
