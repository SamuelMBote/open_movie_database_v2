import { useEffect, useState } from "react";

export default function useValidURL(valueToVerify: string) {
  const [url, setURL] = useState<URL | null>(null)
  const [urlError, setURLError] = useState<boolean>(false)


  useEffect(() => {
    function verifyURL(value: string) {
      try {
        const valid = new URL(value)
        setURL(valid)
        setURLError(false)
      } catch (error) {
        setURLError(true)
      }
    }
    verifyURL(valueToVerify)
  }, [valueToVerify])

  return { url, urlError, setURLError }
}
