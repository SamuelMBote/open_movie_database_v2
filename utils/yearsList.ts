import range from "@/functions/range"
import ISelectInputData from "@/interfaces/Data/ISelectInputData"
export const minYear = 1800
export const maxYear = new Date().getFullYear() + 5

export const years = range(minYear, maxYear)
const yearsList: Array<ISelectInputData> = years.map(y => ({ value: y.toString(), description: y.toString() })).reverse()
export default yearsList

