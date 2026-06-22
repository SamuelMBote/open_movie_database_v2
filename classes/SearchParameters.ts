import ISearchParameters from "@/interfaces/Parameters/ISearchParameters";
import Parameters from "./Parameters";
import { SearchFormType } from "@/components/MainPanel/AsideNavSearch";
export default class SearchParameters extends Parameters implements ISearchParameters {
  s: ISearchParameters['s'] = '';
  page: ISearchParameters['page'] = 1;
  type: ISearchParameters['type'] = null;
  y: ISearchParameters['y'] = null;
  r: ISearchParameters['r'] = 'json';
  callback: ISearchParameters['callback'] = null;
  v: ISearchParameters['v'] = null;

  constructor(object: SearchFormType) {
    super();
    this.s = object.search
    this.y = object.year
    this.type = object.type
  }


}
