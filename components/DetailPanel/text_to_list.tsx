const TextToList = ({ spanText, value }: { spanText: string, value: string }) => {
  if (!value) return null;
  return <ul className='text-white '><span className='font-bold mr-4 text-gold-200'>{spanText}:</span>{String(value).split(', ').map((data, index) => <li key={index} >{data}</li>)}</ul>

}
export default TextToList
