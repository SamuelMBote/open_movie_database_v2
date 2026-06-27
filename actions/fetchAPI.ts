'use server';

import FullMovie from '@/classes/FullMovie';
import Search from '@/classes/Search';
import verifyResponse from '@/functions/verifyResponse';
import { api_data_url } from '@/utils/api_url';
import { notFound } from 'next/navigation';

export default async function fetchAPI<T extends Search | FullMovie>(
  parameters_url: URLSearchParams,
  signal?: AbortSignal
): Promise<T> {
  const url =
    `${api_data_url}?apikey=${process.env.API_KEY}&${parameters_url.toString()}`;
  try {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 10000);

    const response = await fetch(url, {
      signal: signal ? AbortSignal.any([signal, controller.signal]) : controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === 'False') {
      throw new Error(data.Error);
    }

    const verifiedData = verifyResponse(data);

    if (!verifiedData) {
      throw new Error('Invalid API response');
    }

    return verifiedData as T;
  } catch (error) {
    return notFound();
  }
}
