'use client'
import React from 'react'
import BreadCrumbDetail from '../BreadCrumbDetail'
import useFullMovie from '@/store/useFullMovie'
import useSearchStore from '@/store/useSearchStore'

const Header = () => {
  const { active_full_movie, movie } = useFullMovie();
  const { searchString, searchType } = useSearchStore()
  return (
    <header className="h-40">
      <nav className=" h-8 shadow-md">
        <div className='container mx-auto basis-[80%] p-2'>
          <p className='font-mono uppercase'> omdbv²
          </p>
        </div>
      </nav>
      <div className=' h-32 container mx-auto'>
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
    </header>
  )
}

export default Header
