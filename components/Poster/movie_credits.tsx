import { Spinner } from "../ui/spinner"

const CreditBlock = ({
  loading,
  Plot,
  Title,
}: {
  loading: boolean
  Plot: string | null
  Title: string
}) => (
  <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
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
)

const MovieCredits = ({
  loading,
  Plot,
  Title,
  imageError,
  isActive = false,
}: {
  loading: boolean
  Plot: string | null
  Title: string
  imageError: boolean
  isActive?: boolean
}) => {

  const shouldScroll = Plot && !loading

  const visibilityClass = !imageError
    ? `opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${isActive ? '!opacity-100' : ''}`
    : ''

  return (
    <>
      <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm rounded-xl ${visibilityClass}`} />

      <div className={`absolute inset-0 overflow-hidden ${visibilityClass}`}>
        <div
          className={`flex flex-col w-full ${
            shouldScroll
              ? `group-hover:animate-[movieCreditsInfinite_12s_linear_infinite] ${isActive ? 'animate-[movieCreditsInfinite_12s_linear_infinite]' : ''}`
              : 'h-full'
          }`}
          style={shouldScroll ? { height: '200%' } : undefined}
        >
          <CreditBlock loading={loading} Plot={Plot} Title={Title} />
          {shouldScroll && (
            <CreditBlock loading={loading} Plot={Plot} Title={Title} />
          )}
        </div>
      </div>
    </>
  )
}

export default MovieCredits
