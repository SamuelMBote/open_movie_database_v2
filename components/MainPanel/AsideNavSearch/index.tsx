import React from 'react'

import SearchInput from '@/components/FormsComponents/SearchInput'
import SelectInput from '@/components/FormsComponents/SelectInput'
import yearsList from '@/utils/yearsList'
import typesList from '@/utils/typesList'
import SearchButton from '@/components/FormsComponents/Button'

const AsideNavSearch = () => {
  return (
    <aside className="w-full lg:w-1/4 shadow-2xl/30">

      <SearchInput />
      <SelectInput options={yearsList} label='Year' placeholder='Select a Year' />
      <SelectInput options={typesList} label='Type' placeholder='Select the Type' />
      <SearchButton className='rounded-2xl'>Search</SearchButton>
    </aside>
  )
}

export default AsideNavSearch
