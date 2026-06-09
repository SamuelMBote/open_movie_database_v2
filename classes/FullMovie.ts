import IFullMovie from "@/interfaces/Data/IFullMovie";
import IIDTitleResponse from "@/interfaces/Responses/IIDTitleResponse";
import ExtractObject from "./ExtractObject";

export default class FullMovie extends ExtractObject implements IFullMovie {
  private readonly _imdbID: string;
  private readonly _Title: string;
  private readonly _Year: string | number;
  private readonly _Poster: string;
  private readonly _Type: string;
  private readonly _Rated: string;
  private readonly _Released: string;
  private readonly _Runtime: string;
  private readonly _Genre: string;
  private readonly _Director: string;
  private readonly _Writer: string;
  private readonly _Actors: string;
  private readonly _Plot: string;
  private readonly _Language: string;
  private readonly _Country: string;
  private readonly _Awards: string;
  private readonly _Ratings: Array<{ Source: string, Value: string }>;
  private readonly _Metascore: string;
  private readonly _imdbRating: string;
  private readonly _imdbVotes: string;
  private readonly _DVD: string;
  private readonly _BoxOffice: string;
  private readonly _Production: string;
  private readonly _Website: string;
  private readonly _Response: string;
  private _Error?: string | undefined;

  constructor(response: IFullMovie | IIDTitleResponse) {
    super();
    this._imdbID = response.imdbID;
    this._Title = response.Title;
    this._Year = response.Year;
    this._Poster = response.Poster;
    this._Type = response.Type;
    this._Rated = response.Rated;
    this._Released = response.Released;
    this._Runtime = response.Runtime;
    this._Genre = response.Genre;
    this._Director = response.Director;
    this._Writer = response.Writer;
    this._Actors = response.Actors;
    this._Plot = response.Plot;
    this._Language = response.Language;
    this._Country = response.Country;
    this._Awards = response.Awards;
    this._Ratings = response.Ratings;
    this._Metascore = response.Metascore;
    this._imdbRating = response.imdbRating;
    this._imdbVotes = response.imdbVotes;
    this._DVD = response.DVD;
    this._BoxOffice = response.BoxOffice;
    this._Production = response.Production;
    this._Website = response.Website;
    this._Response = response.Response;
    if (response.Error) {
      this._Error = response.Error;
    }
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
  get Rated() {
    return this._Rated;
  }
  get Released() {
    return this._Released;
  }
  get Runtime() {
    return this._Runtime;
  }
  get Genre() {
    return this._Genre;
  }
  get Director() {
    return this._Director;
  }
  get Writer() {
    return this._Writer;
  }
  get Actors() {
    return this._Actors;
  }
  get Plot() {
    return this._Plot;
  }
  get Language() {
    return this._Language;
  }
  get Country() {
    return this._Country;
  }
  get Awards() {
    return this._Awards;
  }
  get Ratings() {
    return this._Ratings;
  }
  get Metascore() {
    return this._Metascore;
  }
  get imdbRating() {
    return this._imdbRating;
  }
  get imdbVotes() {
    return this._imdbVotes;
  }
  get DVD() {
    return this._DVD;
  }
  get BoxOffice() {
    return this._BoxOffice;
  }
  get Production() {
    return this._Production;
  }
  get Website() {
    return this._Website;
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
