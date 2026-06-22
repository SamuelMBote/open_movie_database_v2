import React from 'react'
import { ThemeToggle } from '../ThemeToggle'

const Footer = () => {
  return (
    <footer className=" h-fit grid grid-cols-3 p-2">
      <div className="flex items-center justify-center">

      </div>
      <div className="flex items-center justify-center">
        <p className="">Desenvolvido por Samuel MBote</p>

      </div>
      <div className="flex items-center justify-center">
        <ThemeToggle />
      </div>
    </footer>
  )
}

export default Footer
