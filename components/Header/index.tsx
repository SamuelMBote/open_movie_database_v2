'use client'
import useNotFound from '@/store/useNotFound'
import Link from 'next/link'
import SearchInformation from './search_information'

const Header = () => {
  const { active } = useNotFound()
  return (
    <header className="h-42">
      <nav className=" h-10 shadow-md bg-ocean-400">
        <div className='container mx-auto basis-[80%] p-2'>
          <Link href={'/'} className=' text-gold-200 uppercase relative inline-block after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100'> omdbv²
          </Link>
        </div>
      </nav>
      <SearchInformation notFound={active} />
    </header>
  )
}

export default Header
