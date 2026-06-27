const Paragraph = ({ children, spanText }: React.PropsWithChildren & { spanText: string }) => {
  if (!children) {
    return null
  }
  return <p className='text-white flex flex-col'>
    <span className='font-bold mr-4 text-gold-200'>{spanText}:</span>
    {children}
  </p>
}
export default Paragraph
