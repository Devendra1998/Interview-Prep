/**
 * Topic: Route Handler (Web Request/Response) & Middleware Matcher Pattern
 */
export const middlewareConfig = {
  // Skip static bundles and favicon to keep Edge middleware overhead near zero
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

export function routeGuard(req: Request, hasSessionCookie: boolean): Response | null {
  const url = new URL(req.url);
  if (url.pathname.startsWith("/dashboard") && !hasSessionCookie) {
    return Response.redirect(new URL("/login", url.origin), 307);
  }
  return null; // allow request through
}

export async function GET_health(): Promise<Response> {
  return Response.json({ status: "ok", ts: Date.now() }, { status: 200 });
}
