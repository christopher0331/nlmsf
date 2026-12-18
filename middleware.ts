import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const WP_SITEMAP_PATHS = new Set([
  "/sitemap_index.xml",
  "/post-sitemap.xml",
  "/page-sitemap.xml",
  "/give_forms-sitemap.xml",
  "/nlmsf_snapshot-sitemap.xml",
  "/nlmsf_news_tracker-sitemap.xml",
  "/category-sitemap.xml",
  "/author-sitemap.xml",
]);

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Flyer and social posts print NLMSF.ORG/DONATE. The path is case-sensitive
  // on Netlify, so /DONATE and /Donate 404. Fold every casing onto /donate/.
  // ?form= on this path is the donation checkout — send it to the homepage
  // URL that opens FundraiseUp (?form=DONATE), keeping any other params.
  if (/^\/donate\/?$/i.test(pathname)) {
    const url = request.nextUrl.clone();
    if (searchParams.has("form")) {
      url.pathname = "/";
      const redirect = NextResponse.redirect(url, 307);
      redirect.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
      return redirect;
    }
    if (pathname !== "/donate/") {
      url.pathname = "/donate/";
      return NextResponse.redirect(url, 308);
    }
  }

  if (pathname === "/wp-login.php" || pathname.startsWith("/wp-login.php")) {
    return new NextResponse(null, { status: 410 });
  }

  if (WP_SITEMAP_PATHS.has(pathname)) {
    return NextResponse.redirect(new URL("/sitemap.xml", request.url), 301);
  }

  if (pathname === "/CRI_Patients-Guide-25.pdf") {
    return NextResponse.redirect(
      "https://media.nlmsf.org/wp-content/uploads/2023/01/Leiomyosarcoma-NLF-Flyer-1.pdf",
      301,
    );
  }

  const response = NextResponse.next();

  if (searchParams.has("form")) {
    // Keep FundraiseUp modal behavior, but prevent indexation of query-param variants.
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    const canonicalUrl = `${request.nextUrl.origin}${pathname || "/"}`;
    response.headers.set("Link", `<${canonicalUrl}>; rel="canonical"`);
  }

  return response;
}

export const config = {
  matcher: [
    "/:path*",
  ],
};
