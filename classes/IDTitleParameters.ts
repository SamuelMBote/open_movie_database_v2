import IIDTitleParameters from "@/interfaces/Parameters/IIDTitleParameters";

export default class IDTitleParameters implements IIDTitleParameters {
  private _i?: IIDTitleParameters['i'];
  private _t?: IIDTitleParameters['t'];
  private _plot?: IIDTitleParameters['plot'] = 'short';
  private _type?: IIDTitleParameters['type'];
  private _y?: IIDTitleParameters['y'];
  private _r?: IIDTitleParameters['r'] = 'json';
  private _callback?: IIDTitleParameters['callback'];
  private _v?: IIDTitleParameters['v'] = 1;
  private _parameters: IIDTitleParameters['parameters'] = '';


  get i(): IIDTitleParameters['i'] {
    return this._i;
  }
  set i(value: IIDTitleParameters['i']) {
    this._i = value;
  }
  get t(): IIDTitleParameters['t'] {
    return this._t;
  }
  set t(value: IIDTitleParameters['t']) {
    this._t = value;
  }

  get plot(): IIDTitleParameters['plot'] {
    return this._plot;
  }
  set plot(value: IIDTitleParameters['plot']) {
    this._plot = value;
  }
  get type(): IIDTitleParameters['type'] {
    return this._type;
  }
  set type(value: IIDTitleParameters['type']) {
    this._type = value;
  }
  get y(): IIDTitleParameters['y'] {
    return this._y;
  }
  set y(value: IIDTitleParameters['y']) {
    this._y = value;
  }
  get r(): IIDTitleParameters['r'] {
    return this._r;
  }
  set r(value: IIDTitleParameters['r']) {
    this._r = value;
  }
  get callback(): IIDTitleParameters['callback'] {
    return this._callback;
  }
  set callback(value: IIDTitleParameters['callback']) {
    this._callback = value;
  }
  get v(): IIDTitleParameters['v'] {
    return this._v;
  }
  set v(value: IIDTitleParameters['v']) {
    this._v = value;
  }

  get parameters(): IIDTitleParameters['parameters'] {
    if (!this._i && !this._t) {
      throw new Error("Either 'i' (IMDb ID) or 't' (Title) must be provided.");
    }
    const i = this._i ? `&i=${this._i}` : '';
    const t = this._t ? `&t=${this._t}` : '';
    const plot = this._plot ? `&plot=${this._plot}` : '';
    const type = this._type ? `&type=${this._type}` : '';
    const y = this._y ? `&y=${this._y}` : '';
    const r = this._r ? `&r=${this._r}` : '';
    const callback = this._callback ? `&callback=${this._callback}` : '';
    const v = this._v ? `&v=${this._v}` : '';
    this._parameters = `${i}${t}${plot}${type}${y}${r}${callback}${v}`;
    return this._parameters;
  }

}

