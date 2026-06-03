import FullMovie from "@/classes/FullMovie";
import Search from "@/classes/Search";
import IIDTitleResponse from "@/interfaces/Responses/IIDTitleResponse";
import ISearchResponse from "@/interfaces/Responses/ISearchResponse";

export default function verifyResponse(response: unknown) {
  if (typeof response === "object" && response !== null && "Search" in response) {
    return new Search(response as ISearchResponse);
  }
  return new FullMovie(response as IIDTitleResponse);
}
