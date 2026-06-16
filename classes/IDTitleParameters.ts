import IIDTitleParameters from "@/interfaces/Parameters/IIDTitleParameters";
import Parameters from "./Parameters";

export default class IDTitleParameters extends Parameters implements IIDTitleParameters {
  private _i?: IIDTitleParameters['i'];
  private _t?: IIDTitleParameters['t'];
  private _plot?: IIDTitleParameters['plot'] = 'short';
  private _type?: IIDTitleParameters['type'];
  private _y?: IIDTitleParameters['y'];
  private _r?: IIDTitleParameters['r'] = 'json';
  private _callback?: IIDTitleParameters['callback'];
  private _v?: IIDTitleParameters['v'] = 1;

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
    if (this._type) {
      return this._type;
    } else { return null }
  }
  set type(value: IIDTitleParameters['type']) {
    this._type = value;
  }
  get y(): IIDTitleParameters['y'] {
    if (this._y) {
      return this._y;
    } else {
      return null
    }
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

}

