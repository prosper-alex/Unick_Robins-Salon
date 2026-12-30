/**
 * Top-level 500 Error Mode interceptor.
 *
 * Driven by NEXT_PUBLIC_500_MODE:
 *   - "true"        → every request receives a 500 Error page
 *   - "false"/unset → the application is served normally
 *
 * Existing routes, markup, and scripts are not modified.
 */

const ERROR_500_ENABLED =
  typeof process !== "undefined" &&
  process.env.NEXT_PUBLIC_500_MODE === "true";

export const config = {
  matcher: ["/((?!500\\.html$).*)"],
};

export default async function middleware(request) {
  if (!ERROR_500_ENABLED) {
    return;
  }

  const errorUrl = new URL("/500.html", request.url);
  let html;

  try {
    const res = await fetch(errorUrl);
    html = await res.text();
  } catch {
    html = fallback500Html();
  }

  return new Response(html, {
    status: 500,
    statusText: "Internal Server Error",
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    },
  });
}

function fallback500Html() {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>500 Error</title>
  </head>
  <body>
    <h1>500 Error</h1>
  </body>
</html>`;
}
