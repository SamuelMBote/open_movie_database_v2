import IBasicParameters from "./IBasicParameters";

export default interface IIDTitleParameters extends IBasicParameters {
  /**
   * 	A valid IMDb ID (e.g. tt1285016)
   * @default "<empty>"
   */
  i?: string;
  /**
   * 	Movie title to search for.
   * @default "<empty>"
   */
  t?: string;
  /**
   * Return short or full plot.
   * @default "short"
   */
  plot?: 'short' | 'full';
}
