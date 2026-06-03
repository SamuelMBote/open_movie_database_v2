import IPoster from "../Data/IPoster";
import IBasicResponse from "./IBasicResponse";


export default interface ISearchResponse extends IBasicResponse {
  Search: Array<IPoster>,
  totalResults: string | number
}
