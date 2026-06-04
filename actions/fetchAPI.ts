'use server';
import verifyResponse from "@/functions/verifyResponse";
import { api_data_url } from "@/utils/api_url";

export default async function fetchAPI<T>(parameters_url: string): Promise<T> {
  const url = api_data_url + `?apikey=${process.env.API_KEY}` + parameters_url;

  try {
    const response = await fetch(url);
    const data = await response.json();
    const verifiedData = verifyResponse(data);
    return verifiedData as T;
  } catch (error) {
    console.error("Error fetching API data:", error);
    throw error;
  }
}
