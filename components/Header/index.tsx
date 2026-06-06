import React from 'react'

const Header = () => {
  return (
    <header className="h-40">
      <nav className="bg-white h-8 shadow-md ">
        <div className=' container mx-auto flex items-start justify-start'>
          <p className='font-mono uppercase'> omdbv²
          </p>
        </div>
      </nav>
      <div className=' h-32 container mx-auto flex items-center justify-center'><p>
        Search: <span>{'Text search'}</span></p></div>
    </header>
  )
}

export default Header
