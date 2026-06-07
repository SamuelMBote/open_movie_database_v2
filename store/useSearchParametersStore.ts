import IIDTitleParameters from "@/interfaces/Parameters/IIDTitleParameters";
import ISearchParameters from "@/interfaces/Parameters/ISearchParameters";
import { create } from "zustand";
type ActionParameters = {
  setSearchParameters: (parameters: ISearchParameters | IIDTitleParameters) => void
}
const useSearchParametersStore = create<(ISearchParameters | IIDTitleParameters) & ActionParameters>(set => ({
  s: 'Samuel',
  page: 1,
  i: '',
  t: '',
  type: undefined,
  y: undefined,
  r: 'json',
  callback: undefined,
  v: undefined,
  plot: undefined,

  setSearchParameters: (parameters: ISearchParameters | IIDTitleParameters) => set(() => ({ ...parameters })),

}))
