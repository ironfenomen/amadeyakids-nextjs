const goals = new Set(["program_view", "booking_click", "phone_click", "form_success"]);

export async function POST(request: Request) {
  const event = request.headers.get("x-site-event") ?? "";
  if (!goals.has(event)) return new Response(null, { status: 400 });
  // PM2 captures these four anonymous event names with its existing application logs.
  console.info("site_goal", event);
  return new Response(null, { status: 204 });
}
