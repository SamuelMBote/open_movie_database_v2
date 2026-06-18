import ISearchParameters from "@/interfaces/Parameters/ISearchParameters";
import Parameters from "./Parameters";
import { SearchFormType } from "@/components/MainPanel/AsideNavSearch";
export default class SearchParameters extends Parameters implements ISearchParameters {
  private _s: ISearchParameters['s'] = '';
  private _page?: ISearchParameters['page'] = 1;
  private _type?: ISearchParameters['type'] = null;
  private _y?: ISearchParameters['y'] = null;
  private _r?: ISearchParameters['r'] = 'json';
  private _callback?: ISearchParameters['callback'];
  private _v?: ISearchParameters['v'];

  constructor(object: SearchFormType) {
    super();
    this.s = object.search
    this.y = object.year
    this.type = object.type
  }
  get s(): ISearchParameters['s'] {
    return this._s;
  }
  set s(value: ISearchParameters['s']) {
    this._s = value;
  }
  get page(): ISearchParameters['page'] {
    return this._page;
  }
  set page(value: ISearchParameters['page']) {
    if (value !== undefined && (value < 1 || value > 100)) {
      throw new Error("Page number must be between 1 and 100.");
    }
    this._page = value;
  }

  get type(): ISearchParameters['type'] {
    if (this._type) {
      return this._type;
    } else {
      return null
    }
  }
  set type(value: ISearchParameters['type']) {
    this._type = value;
  }
  get y(): ISearchParameters['y'] {
    if (this._y) {
      return this._y;
    } else {
      return null
    }
  }
  set y(value: ISearchParameters['y']) {
    this._y = value;
  }
  get r(): ISearchParameters['r'] {
    return this._r;
  }
  set r(value: ISearchParameters['r']) {
    this._r = value;
  }
  get callback(): ISearchParameters['callback'] {
    return this._callback;
  }
  set callback(value: ISearchParameters['callback']) {
    this._callback = value;
  }
  get v(): ISearchParameters['v'] {
    return this._v;
  }
  set v(value: ISearchParameters['v']) {
    this._v = value;
  }

}
