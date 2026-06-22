import IPoster from "@/interfaces/Data/IPoster";

export default class Poster implements IPoster {


  constructor(response: IPoster) {
    Object.assign(this, response)
  }
  declare imdbID: string;
  declare Title: string;
  declare Year: string | number;
  declare Poster: string;
  declare Type: string;

}
