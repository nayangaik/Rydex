const gatewayBase = (process.env.NEXT_PUBLIC_GATEWAY || "http://localhost:5000").replace(/\/$/, "");

export async function proxyAuthRequest(request: Request, endpoint: string): Promise<Response> {
  try {
    const headers = new Headers({ "content-type": request.headers.get("content-type") || "application/json" });
    const userAgent = request.headers.get("user-agent");
    if (userAgent) headers.set("user-agent", userAgent);
    const deviceId = request.headers.get("x-device-id");
    if (deviceId) headers.set("x-device-id", deviceId);

    const upstream = await fetch(`${gatewayBase}/api/auth/${endpoint}`, {
      method: request.method,
      headers,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : await request.text(),
      cache: "no-store",
    });
    return new Response(await upstream.arrayBuffer(), {
      status: upstream.status,
      headers: { "content-type": upstream.headers.get("content-type") || "application/json" },
    });
  } catch (error) {
    console.error(`[auth proxy] ${endpoint} gateway request failed:`, error);
    return Response.json({ success: false, message: "Authentication service is unavailable. Please try again." }, { status: 502 });
  }
}
