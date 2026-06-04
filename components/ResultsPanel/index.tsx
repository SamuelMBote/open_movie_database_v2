import React from 'react'
type ResultsPanelProps = React.PropsWithChildren & {}
const ResultsPanel = ({ children }: ResultsPanelProps) => {
  return (
    <section className="w-full flex-1 overflow-auto">{children}</section>
  )
}

export default ResultsPanel
