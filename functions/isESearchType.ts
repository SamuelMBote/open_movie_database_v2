import ESearchType from "@/enums/ESearchType"

const isESearchType = (value: string): value is ESearchType =>
  Object.values(ESearchType).includes(value as ESearchType)
export default isESearchType
