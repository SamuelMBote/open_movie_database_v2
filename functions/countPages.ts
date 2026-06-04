function countPages(value: string | number, itemsPerPage: number = 10): number {
  const pageCount = Number(itemsPerPage)
  if (!Number.isFinite(pageCount) || pageCount <= 0) {
    console.warn(`countPages: invalid itemsPerPage=${itemsPerPage}`)
    return 0
  }

  const total = typeof value === 'string' ? Number(value.trim()) : value
  if (!Number.isFinite(total) || total < 0) {
    console.warn(`countPages: invalid value=${value}`)
    return 0
  }

  const pages = Math.ceil(total / pageCount)
  return Number.isFinite(pages) && pages > 0 ? pages : 0
}

export default countPages
