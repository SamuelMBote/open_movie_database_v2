import EType from "@/enums/ETypes";

export default interface IBasicParameters {
  /**
 * 	Type of result to return.
 * @default '<empty>'
 */
  type: EType | null;
  /**
  * Year of release.
  * @default "<empty>"
  */
  y: number | string | null;
  /**
  * The data type to return.
  * @default "json"
  */
  r: 'json' | 'xml'
  /**
 * 	JSONP callback name.
 * @default "<empty>"
 */
  callback: string | null;
  /**
   * 	API version (reserved for future use).
   * @default 1
   */
  v: number | null;
}
