export default class Parameters {

  get parameters(): URLSearchParams {
    return Object.entries(this).reduce((acc, [key, value]) => {
      if (

        key !== "parameters" &&
        value !== undefined &&
        value !== null &&
        (typeof value !== 'string' || value.trim() !== '')
      ) {
        acc.append(key, value);
      }
      return acc
    }, new URLSearchParams());
  }
}
