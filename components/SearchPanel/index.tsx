import React from 'react'
type SearchPanelProps = React.PropsWithChildren & {}
const SearchPanel = ({ children }: SearchPanelProps) => {
  return (
    <div className="flex-col lg:flex-row flex gap-4 container mx-auto basis-[80%] my-auto rounded-2xl *:rounded-2xl *:p-2 *:bg-amber-200">
      {children}
    </div>
  )
}

export default SearchPanel
