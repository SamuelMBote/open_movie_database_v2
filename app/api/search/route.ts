import fetchAPI from "@/actions/fetchAPI";
import Search from "@/classes/Search";


export async function POST(request: Request) {
  try {
    const body = await request.text();
    const params = new URLSearchParams(body);
    const data = await fetchAPI<Search>(params)

    return Response.json({ message: 'OK', data: data }, { status: 200 });
  } catch (error) {
    return Response.json({ error, message: 'FAIL', data: null }, { status: 422 });

  }

}
