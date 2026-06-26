'use client'
import React from 'react'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../ui/pagination'
import countPages from '@/functions/countPages'
import range from '@/functions/range'
import useSearchStore from '@/store/useSearchStore'
type PagesControlProps = {
  totalResults: string | number,
  currentPage: number
}

const DOTS = 'DOTS' as const

type PaginationRange = Array<number | typeof DOTS>

const PagesControl = ({ totalResults, currentPage = 1 }: PagesControlProps) => {
  const pages = countPages(totalResults)
  const siblingCount = 1

  const paginationRange = React.useMemo<PaginationRange>(() => {
    const totalPageNumbers = siblingCount * 2 + 5

    if (pages <= totalPageNumbers) {
      return range(1, pages)
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1)
    const rightSiblingIndex = Math.min(currentPage + siblingCount, pages)

    const shouldShowLeftDots = leftSiblingIndex > 2
    const shouldShowRightDots = rightSiblingIndex < pages - 1

    const firstPageIndex = 1
    const lastPageIndex = pages

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount
      const leftRange = range(1, leftItemCount)
      return [...leftRange, DOTS, lastPageIndex]
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount
      const rightRange = range(pages - rightItemCount + 1, pages)
      return [firstPageIndex, DOTS, ...rightRange]
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = range(leftSiblingIndex, rightSiblingIndex)
      return [firstPageIndex, DOTS, ...middleRange, DOTS, lastPageIndex]
    }

    return range(1, pages)
  }, [pages, currentPage, siblingCount])
  const { parameters, setPage } = useSearchStore()

  return (
    <nav className=" dark:bg-transparent m-2 p-2 rounded-xl">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href={'#'} onClick={(event) => {
              event.stopPropagation()
              event.preventDefault()
              if (!(currentPage > 1)) {
                return
              }
              setPage(currentPage - 1)

            }} />
          </PaginationItem>

          {paginationRange.map((pageNumber, index) =>
            pageNumber === DOTS ? (
              <PaginationItem key={`${pageNumber}-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={pageNumber}>
                <PaginationLink
                  isActive={pageNumber === parameters.page}
                  href={`/page/${pageNumber}`} // ajuste conforme sua navegação
                  onClick={(event) => {
                    event.stopPropagation()
                    event.preventDefault()
                    setPage(pageNumber)
                    console.log(pageNumber)
                  }}
                >
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            ),
          )}

          <PaginationItem>
            <PaginationNext href="#" onClick={(event) => {
              event.stopPropagation()
              event.preventDefault()
              if (currentPage === pages) {
                return
              }
              setPage(currentPage + 1)

            }} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </nav>
  )
}

export default PagesControl
