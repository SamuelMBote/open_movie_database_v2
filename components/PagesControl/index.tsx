'use client'
import React from 'react'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../ui/pagination'
import countPages from '@/functions/countPages'
import range from '@/functions/range'
import useSearchStore from '@/store/useSearchStore'
import { ChevronFirstIcon, ChevronLastIcon } from 'lucide-react'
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
  const previousPage = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    event.stopPropagation()
    event.preventDefault()
    if (!(currentPage > 1)) {
      return
    }
    setPage(currentPage - 1)

  }
  const nextPage = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    event.stopPropagation()
    event.preventDefault()
    if (currentPage === pages) {
      return
    }
    setPage(currentPage + 1)
  }

  const goToPage = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>, page: number) => {
    event.stopPropagation()
    event.preventDefault()
    setPage(page)
  }
  return (
    <nav className="bg-transparent m-2 p-2 rounded-xl">
      <Pagination>
        <PaginationContent className='flex max-md:flex-col items-center justify-center'>
          <PaginationItem>
            <PaginationLink
              className='text-gold-200 rounded-full hover:text-ocean-400 hover:bg-gold-200 dark:text-gold-200 dark:hover:bg-gold-200/50'
              href={'#'}
              onClick={(event) => goToPage(event, 1)}
            >
              <ChevronFirstIcon />
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationPrevious
              className='text-gold-200 rounded-full hover:text-ocean-400 hover:bg-gold-200 dark:text-gold-200 dark:hover:bg-gold-200/50'
              href={'#'} onClick={previousPage} />
          </PaginationItem>

          <div className='flex'>
            {paginationRange.map((pageNumber, index) =>
              pageNumber === DOTS ? (
                <PaginationItem key={`${pageNumber}-${index}`}>
                  <PaginationEllipsis
                    className='text-gold-200'

                  />
                </PaginationItem>
              ) : (
                <PaginationItem key={pageNumber}>
                  <PaginationLink
                    className='text-gold-200 rounded-full hover:text-ocean-400 hover:bg-gold-200 dark:text-gold-200 dark:hover:bg-gold-200/50'
                    isActive={pageNumber === parameters.page}
                    href={`/page/${pageNumber}`} // ajuste conforme sua navegação
                    onClick={(event) => goToPage(event, pageNumber)}
                  >
                    {pageNumber}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
          </div>

          <PaginationItem>
            <PaginationNext
              className='text-gold-200 rounded-full hover:text-ocean-400 hover:bg-gold-200 dark:text-gold-200 dark:hover:bg-gold-200/50'
              href="#"
              onClick={nextPage} />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink className='text-gold-200 rounded-full hover:text-ocean-400 hover:bg-gold-200 dark:text-gold-200 dark:hover:bg-gold-200/50'
              href={'#'}
              onClick={(event) => goToPage(event, pages)}
            >
              <ChevronLastIcon />
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </nav>
  )
}

export default PagesControl
