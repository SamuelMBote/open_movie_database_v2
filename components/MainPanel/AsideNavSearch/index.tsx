"use client"

import SearchInput from '@/components/FormsComponents/SearchInput'
import SelectInput from '@/components/FormsComponents/SelectInput'
import yearsList, { maxYear, minYear } from '@/utils/yearsList'
import typesList from '@/utils/typesList'
import SearchButton from '@/components/FormsComponents/Button'
import { zodResolver } from "@hookform/resolvers/zod"
import z from 'zod';
import { SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import EType from '@/enums/ETypes'
import ESearchType from '@/enums/ESearchType'
import { toast } from 'sonner'
import SearchParameters from '@/classes/SearchParameters'
import IDTitleParameters from '@/classes/IDTitleParameters'
import useSearchStore from '@/store/useSearchStore'
import fetchAPI from '@/actions/fetchAPI'

const SearchForm = z.object({
  search: z
    .string()
    .min(3, "Bug title must be at least 5 characters.")
    .max(255, "Bug title must be at most 32 characters."),
  type: z.enum(EType).nullable(),
  year: z.string().nullable().refine((value) => {
    if (value) {
      return parseInt(value) >= 1900 && parseInt(value) <= maxYear
    } else {
      return true
    }

  }, { message: `The year must be between ${minYear} and ${maxYear}` }),

  searchType: z.enum(ESearchType)
});

export type SearchFormType = z.infer<typeof SearchForm>;
const AsideNavSearch = () => {
  const searchStore = useSearchStore()
  const form = useForm<SearchFormType>({
    resolver: zodResolver(SearchForm),
    defaultValues: {
      search: "",
      type: EType.MOVIE,
      year: "",
      searchType: ESearchType.FULL
    },
  })
  function verifySearch(data: SearchFormType) {
    if (!data) {
      return null
    }
    if (data.searchType === ESearchType.FULL) {
      const search = new SearchParameters()
      search.s = data.search;
      search.type = data.type
      search.y = data.year
      return search
    } else if (data.searchType === ESearchType.BY_TITLE || data.searchType === ESearchType.BY_ID) {
      const search = new IDTitleParameters()
      if (data.searchType === ESearchType.BY_TITLE) {
        search.t = data.search
      }
      if (data.searchType === ESearchType.BY_ID) {
        search.i = data.search
      }
      search.type = data.type
      search.y = data.year
      return search
    } else {
      return null
    }
  }

  const submitSearch: SubmitHandler<SearchFormType> = (data) => {

    const verifiedSearch = verifySearch(data)
    if (verifiedSearch) {
      fetchAPI(verifiedSearch?.parameters)
    }

  }
  const invalidSearch: SubmitErrorHandler<SearchFormType> = (data) => {
    Object.entries(data).forEach((error) => {
      const message = error[1].message
      toast(message)
    })

  }

  return (
    <aside className="w-full lg:w-1/4 shadow-2xl/30">

      <SearchInput name='search' control={form.control} />
      <SelectInput name='year' control={form.control} options={yearsList} label='Year' placeholder='Select a Year' />
      <SelectInput name='type' control={form.control} options={typesList} label='Type' placeholder='Select the Type' />
      <SearchButton onClick={() => {
        form.handleSubmit(submitSearch, invalidSearch)()
      }} className='rounded-2xl'>Search</SearchButton>
    </aside>
  )
}

export default AsideNavSearch
