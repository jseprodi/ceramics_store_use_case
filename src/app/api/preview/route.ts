import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const redirectPath = url.searchParams.get("redirect") || "/";

  // In a real app you would validate a secret here.

  const res = NextResponse.redirect(new URL(redirectPath, req.url));
  res.cookies.set("__kontent_preview", "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return res;
}

