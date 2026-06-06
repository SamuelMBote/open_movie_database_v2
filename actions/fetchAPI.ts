'use server';
import FullMovie from "@/classes/FullMovie";
import Search from "@/classes/Search";
import verifyResponse from "@/functions/verifyResponse";
import { api_data_url } from "@/utils/api_url";

export default async function fetchAPI<T extends Search | FullMovie>(parameters_url: URLSearchParams): Promise<T | null> {
  const url = api_data_url + `?apikey=${process.env.API_KEY}&` + parameters_url;
  console.log(url)
  try {
    const response = await fetch(url);
    const data = await response.json();
    const verifiedData = verifyResponse(data);
    if (!verifiedData) {
      throw new Error('Error on data of response')
    }
    return verifiedData as T;
  } catch (error) {
    console.error("Error fetching API data:", error);
    throw error;
  }
}
