import IIDTitleParameters from "@/interfaces/Parameters/IIDTitleParameters";
import Parameters from "./Parameters";

export default class IDTitleParameters extends Parameters implements IIDTitleParameters {
  i?: IIDTitleParameters['i'];
  t?: IIDTitleParameters['t'];
  plot: IIDTitleParameters['plot'] = 'short';
  type: IIDTitleParameters['type'] = null;
  y: IIDTitleParameters['y'] = null;
  r: IIDTitleParameters['r'] = 'json';
  declare callback: IIDTitleParameters['callback'];
  v: IIDTitleParameters['v'] = null;


}

