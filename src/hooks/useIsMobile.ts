import { useEffect, useState } from "react";

const QUERY = "(max-width: 768px), (pointer: coarse)";

/** True for small screens or touch-primary devices — used to decide on the 2D map fallback. */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(QUERY);
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return isMobile;
}
