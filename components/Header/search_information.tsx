import useFullMovie from "@/store/useFullMovie";
import useSearchStore from "@/store/useSearchStore";
import Link from "next/link";
import BreadCrumbDetail from "../BreadCrumbDetail";
type SearchInformationProps = { notFound?: boolean }

const SearchInformation = ({ notFound }: SearchInformationProps) => {
  const { active_full_movie, movie } = useFullMovie();
  const { parameters } = useSearchStore()
  if (notFound) {
    return <div className='h-32 container mx-auto'>

      <div className='h-30 flex items-center justify-center'>
        <div className='flex flex-col items-center'>
          <p className='text-3xl uppercase font-mono'>Page Not Found </p>
          <Link href={'/'} className=' text-amber-900 relative inline-block after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100'>Go Back Home</Link>
        </div>
      </div>
    </div>
  }
  return <div className='h-32 container mx-auto'>
    <div className='h-fit container mx-auto p-2'>
      {active_full_movie && <BreadCrumbDetail type={movie && movie.Type ? movie.Type : ''} title={movie && movie.Title ? movie.Title : ''} />}
    </div>
    {!active_full_movie ? (<>
      <div className='flex items-center justify-center h-10'>
        <p>
          Search: <span className="uppercase">{parameters.search}</span>
        </p>
      </div>
      <div className='flex items-center justify-between gap-4 h-20'>
        {parameters.year && <p>
          Year: <span>{parameters.year}</span>
        </p>}
        {parameters.type && <p>
          Type: <span className="uppercase">{parameters.type}</span>
        </p>}
      </div>
    </>) : <>
      <div className='h-30 flex items-center justify-center'>
        <p className='text-3xl uppercase font-mono'>{movie.Title} <span>({movie.Year})</span></p>
      </div></>
    }
  </div >
}
export default SearchInformation
