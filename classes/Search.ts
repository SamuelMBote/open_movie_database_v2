import IPoster from "@/interfaces/Data/IPoster";
import ISearch from "@/interfaces/Data/ISearch";
import ISearchResponse from "@/interfaces/Responses/ISearchResponse";
import ExtractObject from "./ExtractObject";

export default class Search extends ExtractObject implements ISearch {
  private readonly _Search: Array<IPoster>;
  private readonly _totalResults: string | number;
  private readonly _Response: string;
  private _Error?: string;

  constructor(response: ISearchResponse | ISearch) {
    super();
    this._Search = response.Search;
    this._totalResults = response.totalResults;
    this._Response = response.Response;
    if (response.Error) {
      this._Error = response.Error;
    }
  }

  get Search() {
    return this._Search;
  }
  get totalResults() {
    return this._totalResults;
  }
  get Response() {
    return this._Response;
  }
  get Error() {
    if (!this._Error) {
      this._Error = '';
    }
    return this._Error;
  }
}
