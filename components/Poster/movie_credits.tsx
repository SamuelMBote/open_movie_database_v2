import { Spinner } from "../ui/spinner"

const MovieCredits = ({
  loading,
  Plot,
  Title,
  imageError
}: {
  loading: boolean
  Plot: string | null
  Title: string
  imageError: boolean
}) => {

  return (
    <>
      <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm rounded-xl ${!imageError ? 'opacity-0 transition-opacity duration-200 group-hover:opacity-100' : ''}`} />

      <div className={`absolute inset-0 overflow-hidden ${!imageError ? 'opacity-0 transition-opacity duration-200 group-hover:opacity-100' : ''}`}>
        <div className={`absolute inset-0 flex flex-col items-center justify-center px-4 text-center ${Plot && !loading ? 'group-hover:animate-[movieCredits_12s_linear_forwards]' : ''}`} >
          <p className="text-white font-bold mb-4">
            {Title}
          </p>

          {loading && <Spinner className="text-white mx-auto mb-4" />}

          {Plot && !loading ? (
            <p className="text-white text-sm leading-relaxed">
              {Plot}
            </p>
          ) : null}
        </div>
      </div>
    </>
  )
}
export default MovieCredits
