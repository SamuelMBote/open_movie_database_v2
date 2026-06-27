import fetchAPI from "@/actions/fetchAPI";
import FullMovie from "@/classes/FullMovie";

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const params = new URLSearchParams(body);
    const signal = request.signal

    const data = await fetchAPI<FullMovie>(params, signal)

    return Response.json({ message: 'OK', data: data }, { status: 200 });
  } catch (error) {
    let errorMessage = null
    if (error instanceof Error) {
      errorMessage = error.message
    }

    return Response.json({ error: errorMessage, message: 'FAIL', data: null }, { status: 422 });

  }

}
