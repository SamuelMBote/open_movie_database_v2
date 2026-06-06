import range from "@/functions/range"
import ISelectInputData from "@/interfaces/Data/ISelectInputData"

export const years = range(1900, new Date().getFullYear() + 5)
const yearsList: Array<ISelectInputData> = years.map(y => ({ value: y.toString(), description: y.toString() })).reverse()
export default yearsList

