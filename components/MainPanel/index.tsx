import React from 'react'
import AsideNavSearch from './AsideNavSearch'
import ResultsPanel from './ResultsPanel'
type SearchPanelProps = React.PropsWithChildren & {}
const MainPanel = ({ children }: SearchPanelProps) => {
  return (
    <div className="flex-col lg:flex-row p-4 flex gap-2 container mx-auto my-auto rounded-2xl *:shadow-2xl/30 *:rounded-2xl *:p-2 *:bg-ocean-400 *:dark:bg-ocean-400">
      <AsideNavSearch />
      <ResultsPanel>{children}</ResultsPanel>
    </div>
  )
}

export default MainPanel
