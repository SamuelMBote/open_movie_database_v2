export default interface IBasicParameters {
  /**
 * 	Type of result to return.
 * @default '<empty>'
 */
  type?: 'movie' | 'series' | 'episode';
  /**
  * Year of release.
  * @default "<empty>"
  */
  y?: number;
  /**
  * The data type to return.
  * @default "json"
  */
  r?: 'json' | 'xml'
  /**
 * 	JSONP callback name.
 * @default "<empty>"
 */
  callback?: string;
  /**
   * 	API version (reserved for future use).
   * @default 1
   */
  v?: number;

  parameters: string;
}
