export default class Parameters {
  private _parameters: URLSearchParams = new URLSearchParams();

  get parameters(): URLSearchParams {
    Object.entries(this).forEach(([key, value]) => {
      if (
        key.startsWith("_") &&
        key !== "_parameters" &&
        value !== undefined &&
        value !== null &&
        (typeof value !== 'string' || value.trim() !== '')
      ) {
        this.setParameterItem(
          key.substring(1),
          value
        );
      }
    });

    return this._parameters
  }



  private setParameterItem(key: string, value: string) {

    this._parameters.set(key, value)
  }
}
