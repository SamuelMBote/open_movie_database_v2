import IPoster from "@/interfaces/Data/IPoster";

export default class Poster implements IPoster {
  private readonly _imdbID: string;
  private readonly _Title: string;
  private readonly _Year: string | number;
  private readonly _Poster: string;
  private readonly _Type: string;

  constructor(response: IPoster) {
    this._imdbID = response.imdbID;
    this._Title = response.Title;
    this._Year = response.Year;
    this._Poster = response.Poster;
    this._Type = response.Type;
  }

  get imdbID() {
    return this._imdbID;
  }
  get Title() {
    return this._Title;
  }
  get Year() {
    return this._Year;
  }
  get Poster() {
    return this._Poster;
  }
  get Type() {
    return this._Type;
  }
}
