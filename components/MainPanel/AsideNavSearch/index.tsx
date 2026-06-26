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
import { toast } from 'sonner'
import useSearchStore from '@/store/useSearchStore'

const SearchForm = z.object({
  search: z
    .string()
    .min(3, "Search must have at least 3 characters.")
    .max(255, "Search must have at most 255 characters."),
  type: z.enum(EType).nullable(),
  year: z.string().nullable().refine((value) => {
    if (value) {
      return parseInt(value) >= 1900 && parseInt(value) <= maxYear
    } else {
      return true
    }

  }, { message: `The year must be between ${minYear} and ${maxYear}` }),
  page: z.number().nullable(),
});

export type SearchFormType = z.infer<typeof SearchForm>;
const AsideNavSearch = () => {

  const { parameters, setSearchParameters } = useSearchStore()


  const form = useForm<SearchFormType>({
    resolver: zodResolver(SearchForm),
    defaultValues: {
      search: "",
      type: null,
      year: null,
      page: parameters.page
    },
  })


  const submitSearch: SubmitHandler<SearchFormType> = async (data) => {
    setSearchParameters(data)

  }

  const invalidSearch: SubmitErrorHandler<SearchFormType> = (data) => {
    Object.entries(data).forEach((error) => {
      console.log(error)
      const message = error[1].message
      toast.error(message, { description: `Field: ${error[0].toString().toUpperCase()}` })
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
