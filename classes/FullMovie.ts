import IFullMovie from "@/interfaces/Data/IFullMovie";
import IIDTitleResponse from "@/interfaces/Responses/IIDTitleResponse";
import ExtractObject from "./ExtractObject";

export default class FullMovie extends ExtractObject<FullMovie> implements IFullMovie {

  constructor(response: IFullMovie | IIDTitleResponse) {
    super();
    Object.assign(this, response)
  }
  declare Rated: string;
  declare Released: string;
  declare Runtime: string;
  declare Genre: string;
  declare Director: string;
  declare Writer: string;
  declare Actors: string;
  declare Plot: string;
  declare Language: string;
  declare Country: string;
  declare Awards: string;
  declare Ratings: { Source: string; Value: string; }[];
  declare Metascore: string;
  declare imdbRating: string;
  declare imdbVotes: string;
  declare DVD: string;
  declare BoxOffice: string;
  declare Production: string;
  declare Website: string;
  declare Response: string;
  declare Error?: string;
  declare Title: string;
  declare Year: string | number;
  declare Poster: string;
  declare imdbID: string;
  declare Type: string;
  
}
