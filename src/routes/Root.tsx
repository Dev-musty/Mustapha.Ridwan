import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

/** Layout route: start each page at the top. */
export default function Root() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return <Outlet />;
}
