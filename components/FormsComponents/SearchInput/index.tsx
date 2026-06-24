'use client';
import React from 'react'
import { Search } from 'lucide-react'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Control, Controller } from 'react-hook-form';
import { SearchFormType } from '@/components/MainPanel/AsideNavSearch';
type SearchInputProps = {
  name: keyof SearchFormType,
  control: Control<SearchFormType>
}

const SearchInput = ({ name, control }: SearchInputProps) => {


  return (
    <Controller name={name} control={control} render={({ field, }) => (
      <InputGroup className="w-full mb-2 bg-white rounded-xl p-2">
        <InputGroupInput placeholder='Search...' className='dark:text-black'
          {...field}
          value={field.value ?? ''}
        />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>

      </InputGroup >)}
    />
  )
}

export default SearchInput
