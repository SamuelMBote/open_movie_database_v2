import fetchAPI from "@/actions/fetchAPI";
import Search from "@/classes/Search";


export async function POST(request: Request) {
  try {
    const body = await request.text();
    const params = new URLSearchParams(body);
    const signal = request.signal
    const data = await fetchAPI<Search>(params, signal)

    if (!data) {
      return Response.json({ error: 'Movie not found!', message: 'FAIL', data: null }, { status: 404 });
    }
    return Response.json({ message: 'OK', data: data }, { status: 200 });
  } catch {
    return Response.json({ error: 'OMDb request failed', message: 'FAIL', data: null }, { status: 502 });

  }

}
