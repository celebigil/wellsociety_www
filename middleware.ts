import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  const hostname = host.split(":")[0].toLowerCase();

  if (
    hostname === "localhost" ||
    hostname.endsWith(".pages.dev") ||
    /^\d+\.\d+\.\d+\.\d+$/.test(hostname) ||
    hostname.startsWith("www.")
  ) {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.host = `www.${hostname}`;
  url.protocol = "https:";
  url.port = "";
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
