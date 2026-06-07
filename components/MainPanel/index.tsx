import React from 'react'
import AsideNavSearch from './AsideNavSearch'
import ResultsPanel from './ResultsPanel'
type SearchPanelProps = React.PropsWithChildren & {}
const MainPanel = ({ children }: SearchPanelProps) => {
  return (
    <div className="flex-col lg:flex-row flex gap-4 container mx-auto basis-[80%] my-auto rounded-2xl *:shadow-2xl/30 *:rounded-2xl *:p-2 *:bg-linear-to-t *:from-gray-500 *:to-gray-600 ">
      <AsideNavSearch />
      <ResultsPanel>{children}</ResultsPanel>
    </div>
  )
}

export default MainPanel
