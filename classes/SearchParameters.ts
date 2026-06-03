import ISearchParameters from "@/interfaces/Parameters/ISearchParameters";


export default class SearchParameters implements ISearchParameters {
  private _s: ISearchParameters['s'] = '';
  private _page?: ISearchParameters['page'];
  private _type?: ISearchParameters['type'];
  private _y?: ISearchParameters['y'];
  private _r?: ISearchParameters['r'] = 'json';
  private _callback?: ISearchParameters['callback'];
  private _v?: ISearchParameters['v'] = 1;
  private _parameters: ISearchParameters['parameters'] = '';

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
    return this._type;
  }
  set type(value: ISearchParameters['type']) {
    this._type = value;
  }
  get y(): ISearchParameters['y'] {
    return this._y;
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

  get parameters(): ISearchParameters['parameters'] {

    if (!this._s || !this._s.trim()) {
      throw new Error("Search term 's' is required and cannot be empty.");
    }
    const s = this._s && this._s.trim() ? `&s=${encodeURIComponent(this._s)}` : '';

    const page = this._page ? `&page=${this._page}` : '';
    const type = this._type ? `&type=${this._type}` : '';
    const y = this._y ? `&y=${this._y}` : '';
    const r = this._r ? `&r=${this._r}` : '';
    const callback = this._callback ? `&callback=${this._callback}` : '';
    const v = this._v ? `&v=${this._v}` : '';
    this._parameters = `${s}${page}${type}${y}${r}${callback}${v}`;
    return this._parameters
  }
}
