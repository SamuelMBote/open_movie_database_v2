import IPoster from "@/interfaces/Data/IPoster";
import ISearch from "@/interfaces/Data/ISearch";
import ISearchResponse from "@/interfaces/Responses/ISearchResponse";
import ExtractObject from "./ExtractObject";

export default class Search extends ExtractObject<Search> implements ISearch {
  declare Search: Array<IPoster>;
  declare totalResults: string | number;
  declare Response: string;
  declare Error?: string;

  constructor(response: ISearchResponse | ISearch) {
    super();
    Object.assign(this, response)
  }

}
