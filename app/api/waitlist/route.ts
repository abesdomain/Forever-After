export async function POST(request: Request) {
  try {
    const { name, email } = await request.json();

    // This endpoint won't run in static export mode.
    // For production, use a Cloudflare Worker or call Loops.so directly from the client.
    console.log("Waitlist signup:", { name, email });

    return Response.json({ success: true }, { status: 200 });
  } catch (error) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}
