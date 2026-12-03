import { proxyAuthRequest } from "@/lib/gatewayAuthProxy";

export const POST = (request: Request) => proxyAuthRequest(request, "forgot-password");
