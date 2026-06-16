'use client';
import React from 'react'
import { Search } from 'lucide-react'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Control, Controller } from 'react-hook-form';
import { SearchFormType } from '@/components/MainPanel/AsideNavSearch';
import DropdownMenuSearchType from './dropdown_menu_search_type';
type SearchInputProps = {
  name: keyof SearchFormType,
  control: Control<SearchFormType>
}

const SearchInput = ({ name, control }: SearchInputProps) => {


  return (
    <Controller name={name} control={control} render={({ field, }) => (
      <InputGroup className="w-full mb-2 bg-white rounded-xl p-2">
        <InputGroupInput
          {...field}
          value={field.value ?? ''}
        />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <DropdownMenuSearchType name='searchType' control={control} />
        </InputGroupAddon>
      </InputGroup >)}
    />
  )
}

export default SearchInput
