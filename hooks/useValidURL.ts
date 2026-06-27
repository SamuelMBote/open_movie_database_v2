import { useMemo } from "react";

export default function useValidURL(value: string) {
  return useMemo(() => {
    if (!value.trim()) {
      return {
        url: null,
        urlError: false,
      };
    }

    try {
      const url = new URL(value);

      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error();
      }

      return {
        url,
        urlError: false,
      };
    } catch {
      return {
        url: null,
        urlError: true,
      };
    }
  }, [value]);
}
