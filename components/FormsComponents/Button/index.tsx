import { Button } from '@/components/ui/button'
import React from 'react'
type SearchButtonProps = React.ComponentProps<'button'>
const SearchButton = ({ children }: SearchButtonProps) => {
  return (
    <div className='w-full  flex items-center justify-center'>
      <Button className='rounded-2xl hover:cursor-pointer' variant="secondary" > {children}</Button>
    </div>
  )
}

export default SearchButton
