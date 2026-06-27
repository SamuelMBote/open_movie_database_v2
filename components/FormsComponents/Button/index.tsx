import { Button } from '@/components/ui/button'
import React from 'react'
type SearchButtonProps = React.ComponentProps<'button'>
const SearchButton = ({ children, ...props }: SearchButtonProps) => {
  return (
    <Button {...props} variant="secondary" type='button' className='w-full rounded-2xl group pointer-events-auto cursor-pointer bg-gold-200 hover:bg-gold-100   text-ocean-400 dark:bg-gold-200 dark:hover:bg-gold-100  dark:text-ocean-400' >
      <span className='text-black relative inline-block after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-300 group-hover:after:scale-x-100 '> {children} </span>
    </Button>
  )
}

export default SearchButton
