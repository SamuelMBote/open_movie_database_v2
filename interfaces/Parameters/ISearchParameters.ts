import IBasicParameters from "./IBasicParameters";

export default interface ISearchParameters extends IBasicParameters {
  /**
   * 	The movie title to search for.
   * @default "<empty>"
   */
  s: string;
  /**
   * 	Page number to return.
   * @default 1
   * @validate 1 <= page <= 100
   */
  page?: number;
}
