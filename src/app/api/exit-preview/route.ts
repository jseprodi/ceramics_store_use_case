import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const redirectPath = url.searchParams.get("redirect") || "/";

  const res = NextResponse.redirect(new URL(redirectPath, req.url));
  res.cookies.delete("__kontent_preview");

  return res;
}

