'use client'
import React from 'react'
import BreadCrumbDetail from '../BreadCrumbDetail'
import useFullMovie from '@/store/useFullMovie'
import useSearchStore from '@/store/useSearchStore'
import useNotFound from '@/store/useNotFound'
import Link from 'next/link'
type HeaderProps = { notFound?: boolean }
const SearchInformation = ({ notFound }: HeaderProps) => {
  const { active_full_movie, movie } = useFullMovie();
  const { searchString, searchType } = useSearchStore()
  if (notFound) {
    return <div className='h-32 container mx-auto'>

      <div className='h-30 flex items-center justify-center'>
        <div className='flex flex-col items-center'>
          <p className='text-3xl uppercase font-mono'>Page Not Found </p>
          <Link href={'/'} className=' text-amber-900 relative inline-block after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100'>Go Back Home</Link>
        </div>
      </div>
    </div>
  }
  return <div className='h-32 container mx-auto'>
    <div className='h-fit container mx-auto p-2'>
      {active_full_movie && <BreadCrumbDetail type={movie && movie.Type ? movie.Type : ''} title={movie && movie.Title ? movie.Title : ''} />}
    </div>
    {!active_full_movie ? (<>
      <div className='flex items-center justify-center h-10'>
        <p>
          Search: <span className='uppercase'>{searchType.text}</span>
        </p>

      </div>
      <div className='flex items-center justify-around h-20'>
        <p>
          Search: <span>{searchString}</span>
        </p>
        <p>
          Year: <span>{'Ano'}</span>
        </p>
        <p>
          Type: <span>{'Movie'}</span>
        </p>
      </div>
    </>) : <>
      <div className='h-30 flex items-center justify-center'>
        <p className='text-3xl uppercase font-mono'>{movie.Title} <span>({movie.Year})</span></p>
      </div></>}
  </div>
}
const Header = () => {
  const { active } = useNotFound()
  return (
    <header className="h-40">
      <nav className=" h-8 shadow-md">
        <div className='container mx-auto basis-[80%] p-2'>
          <Link href={'/'} className='text-amber-900 uppercase relative inline-block after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100'> omdbv²
          </Link>
        </div>
      </nav>
      <SearchInformation notFound={active} />
    </header>
  )
}

export default Header
