import IPoster from "../Data/IPoster";
import IBasicResponse from "./IBasicResponse";


export default interface IIDTitleResponse extends IBasicResponse, IPoster {
  Rated: string,
  Released: string,
  Runtime: string,
  Genre: string,
  Director: string,
  Writer: string,
  Actors: string,
  Plot: string,
  Language: string,
  Country: string,
  Awards: string,
  Ratings: Array<{ Source: string, Value: string }>,
  Metascore: string,
  imdbRating: string,
  imdbVotes: string,
  DVD: string,
  BoxOffice: string,
  Production: string,
  Website: string,
}
