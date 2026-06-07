import React from 'react'
import BreadCrumbDetail from '../BreadCrumbDetail'

const Header = () => {
  const movie_detail = { enabled: false, type: 'Movie', title: 'Star Wars' }
  return (
    <header className="h-40">
      <nav className="bg-white h-8 shadow-md ">
        <div className=' container mx-auto flex items-start justify-start'>
          <p className='font-mono uppercase'> omdbv²
          </p>
        </div>
      </nav>
      <div className=' h-32 container mx-auto'>
        <div className='py-4 h-2'>
          {movie_detail.enabled && <BreadCrumbDetail type={movie_detail.type} title={movie_detail.title} />}   </div>
        {!movie_detail.enabled ? (<>
          <div className='flex items-center justify-center h-10'>
            <p>
              Search:
            </p>

          </div>
          <div className='flex items-center justify-around h-20'>
            <p>
              Search: <span>{'Resultado'}</span>
            </p>
            <p>
              Year: <span>{'Ano'}</span>
            </p>
            <p>
              Type: <span>{'Movie'}</span>
            </p>
          </div>
        </>) : <>
          <div className='h-30'></div></>}
      </div>
    </header>
  )
}

export default Header
