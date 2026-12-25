'use server';

import FullMovie from '@/classes/FullMovie';
import Search from '@/classes/Search';
import verifyResponse from '@/functions/verifyResponse';
import { api_data_url } from '@/utils/api_url';

export default async function fetchAPI<T extends Search | FullMovie>(
  parameters_url: URLSearchParams,
  signal?: AbortSignal
): Promise<T | null> {
  const url =
    `${api_data_url}?apikey=${process.env.API_KEY}&${parameters_url.toString()}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(url, {
      signal: signal ? AbortSignal.any([signal, controller.signal]) : controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === 'False') {
      if (data.Error === 'Movie not found!') return null;
      throw new Error(data.Error);
    }

    const verifiedData = verifyResponse(data);

    if (!verifiedData || data.Response !== 'True' ||
      !(Array.isArray(data.Search) || (data.Title && Array.isArray(data.Ratings)))) {
      throw new Error('Invalid API response');
    }

    return verifiedData as T;
  } finally {
    clearTimeout(timeout);
  }
}
