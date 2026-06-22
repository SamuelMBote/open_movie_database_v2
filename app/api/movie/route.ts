import fetchAPI from "@/actions/fetchAPI";
import FullMovie from "@/classes/FullMovie";
import Search from "@/classes/Search";


export async function POST(request: Request) {
  try {
    const body = await request.text();
    console.log(body)
    const params = new URLSearchParams(body);
    const data = await fetchAPI<FullMovie>(params)

    return Response.json({ message: 'OK', data: data }, { status: 200 });
  } catch (error) {
    return Response.json({ message: 'FAIL', data: null }, { status: 422 });

  }

}
