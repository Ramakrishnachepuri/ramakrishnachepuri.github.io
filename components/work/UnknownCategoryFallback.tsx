"use client";

import { useEffect, useState } from "react";

/**
 * On GitHub Pages an unknown /work/category/<id>/ is served by 404.html.
 * This sends it to All Projects instead of leaving the visitor on an error page.
 */
export default function UnknownCategoryFallback() {
  const [redirecting, setRedirecting] = useState(false);
  useEffect(() => {
    if (/^\/work\/category(\/|$)/.test(window.location.pathname)) {
      setRedirecting(true);
      window.location.replace("/work/");
    }
  }, []);
  return redirecting ? (
    <p className="mt-4 text-[15px] text-ink" data-testid="category-fallback">
      This area is not on the site, so I am taking you to all projects.
    </p>
  ) : null;
}
