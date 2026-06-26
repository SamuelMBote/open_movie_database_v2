import React from 'react'
import ThemeToggle from '../ThemeToggle'

const Footer = () => {
  return (
    <footer className=" h-fit flex p-2">
      <div className=' hidden md:block md:basis-1/3 '></div>
      <div className="basis-2/3 md:basis-1/3 flex items-center justify-center">
        <p className="">Desenvolvido por Samuel MBote</p>

      </div>
      <div className="basis-1/3 flex items-center justify-end-safe">
        <ThemeToggle />
      </div>
    </footer>
  )
}

export default Footer
