import { NextResponse, type NextRequest } from "next/server";
import { isLegacyTemplatePath } from "@/lib/legacy-paths";

/** 旧テンプレート URL は削除済みとして 410 を返す（Search Console の一時削除と併用） */
export function proxy(request: NextRequest) {
  if (!isLegacyTemplatePath(request.nextUrl.pathname)) {
    return NextResponse.next();
  }
  return new NextResponse("Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}

export const config = {
  matcher: [
    "/category",
    "/category/:path*",
    "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})",
    "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:path*",
  ],
};
