'use client';
import React from 'react'
import { ChevronDownIcon, Search } from 'lucide-react'
import useSearchTypeStore from '@/store/useSearchTypeStore';
import search_types from '@/utils/search_types';
import isESearchType from '@/functions/isESearchType';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const SearchInput = () => {
  const search_type_value = useSearchTypeStore((state) => state.value)
  const search_type_text = useSearchTypeStore((state) => state.text)
  const setSearchType = useSearchTypeStore(state => state.setSearchType)
  React.useEffect(() => {
    console.log({ search_type_value, search_type_text })
  }, [search_type_value, search_type_text])
  return (
    <InputGroup className="w-full mb-2 bg-white rounded-xl p-2">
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
