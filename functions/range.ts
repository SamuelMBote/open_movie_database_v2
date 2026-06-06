const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index)

export default range
