'use client';
import React from 'react'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '../ui/input-group'
import { ChevronDownIcon, Search } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '../ui/dropdown-menu'
import useSearchTypeStore from '@/store/useSearchTypeStore';
import search_types from '@/utils/search_types';
import ESearchType from '@/enums/ESearchType';
import isESearchType from '@/functions/isESearchType';

const SearchInput = () => {
  const search_type_value = useSearchTypeStore((state) => state.value)
  const search_type_text = useSearchTypeStore((state) => state.text)
  const setSearchType = useSearchTypeStore(state => state.setSearchType)
  React.useEffect(() => {
    console.log({ search_type_value, search_type_text })
  }, [search_type_value, search_type_text])
  return (
    <InputGroup className="w-full bg-white rounded-xl">
      <InputGroupInput placeholder="Search..." />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <DropdownMenu >
          <DropdownMenuTrigger asChild>
            <InputGroupButton className="pr-1.5! text-xs rounded-2xl bg-transparent border-none outline-none hover:border-none hover:outline-none">
              {search_type_text || 'Search In...'} <ChevronDownIcon className="size-3" />
            </InputGroupButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="[--radius:0.95rem] rounded-xl">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Type of Search</DropdownMenuLabel>

              <DropdownMenuRadioGroup
                value={search_type_value}
                onValueChange={(value) => {
                  if (isESearchType(value)) {
                    setSearchType(value)
                  }
                }}
              >
                {search_types.map((item) => {
                  return <DropdownMenuRadioItem value={item.value} key={item.value}>
                    {item.text}
                  </DropdownMenuRadioItem>
                })}

              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </InputGroupAddon>
    </InputGroup >)
}

export default SearchInput
