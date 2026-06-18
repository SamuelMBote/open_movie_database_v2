'use server';
import FullMovie from "@/classes/FullMovie";
import Search from "@/classes/Search";
import verifyResponse from "@/functions/verifyResponse";
import { api_data_url } from "@/utils/api_url";

export default async function fetchAPI<T extends Search | FullMovie>(
  parameters_url: URLSearchParams
): Promise<T> {

  const url =
    `${api_data_url}?apikey=${process.env.API_KEY}&${parameters_url.toString()}`;
  console.log(url)
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === 'False') {
      throw new Error(data.Error)
    }

    const verifiedData = verifyResponse(data);

    if (!verifiedData) {
      throw new Error('Invalid API response');
    }

    return verifiedData as T;

  } catch (error) {
    if (error instanceof Error) {
      console.error('Error fetching API data:', error.message);
    }
    throw error;

  }
}
