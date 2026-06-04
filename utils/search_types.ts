import ESearchType from "@/enums/ESearchType"
import ISearchType from "@/interfaces/Data/ISearchType"

const search_types: Array<ISearchType> = [{ value: ESearchType.FULL, text: 'Full Search' }, { value: ESearchType.BY_ID, text: 'By ID' }, { value: ESearchType.BY_TITLE, text: 'By Title' }]
export default search_types
