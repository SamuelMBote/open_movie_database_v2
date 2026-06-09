'use client';
import React from 'react'
import { ChevronDownIcon, Search } from 'lucide-react'
import search_types from '@/utils/search_types';
import isESearchType from '@/functions/isESearchType';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import useSearchStore from '@/store/useSearchStore';
const SearchInput = () => {
  const searchType = useSearchStore((state) => state.searchType)
  const searchString = useSearchStore((state) => state.searchString)
  const setSearchType = useSearchStore(state => state.setSearchType)
  const setSearchString = useSearchStore(state => state.setSearchString)

  React.useEffect(() => {
  }, [searchType.value])
  return (

    <InputGroup className="w-full mb-2 bg-white rounded-xl p-2">
      <InputGroupInput value={searchString} onChange={(event) => {
        setSearchString(event.currentTarget.value)
      }} placeholder="Search..." />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <DropdownMenu >
          <DropdownMenuTrigger asChild>
            <InputGroupButton className="pr-1.5! text-xs rounded-2xl bg-transparent border-none outline-none hover:border-none hover:outline-none">
              {searchType.text || 'Search In...'} <ChevronDownIcon className="size-3" />
            </InputGroupButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="[--radius:0.95rem] rounded-xl">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Type of Search</DropdownMenuLabel>

              <DropdownMenuRadioGroup
                value={searchType.value}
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
    </InputGroup >
  )
}

export default SearchInput
