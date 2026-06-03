import IBasicResponse from "./Responses/IBasicResponse";
import IPoster from "./IPoster";

export default interface ISearchResponse extends IBasicResponse {
  Search: Array<IPoster>,
  totalResults: string | number
}
