import EType from "@/enums/ETypes";
import ISelectInputData from "@/interfaces/Data/ISelectInputData";

const typesList: Array<ISelectInputData> = [
  { value: EType.MOVIE, description: 'Movie' },
  { value: EType.SERIES, description: 'Series' },
  { value: EType.EPISODE, description: 'Episode' }
]
export default typesList
