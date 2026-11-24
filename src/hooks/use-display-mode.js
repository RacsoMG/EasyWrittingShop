import { useCallback, useState } from "react";

import {
  applyDisplayMode,
  readDisplayMode,
  writeDisplayMode,
} from "@/lib/display-mode";

/**
 * Exposes the current display mode and a setter.
 *
 * Switching reloads the page after applying the viewport: mobile browsers keep the
 * previous zoom scale when the viewport meta changes at runtime (notably iOS Safari
 * when going back to device-width), so a reload guarantees a clean layout at the
 * correct scale. The inline head script then restores the mode before first paint.
 *
 * @returns {{ displayMode: "auto"|"desktop", setDisplayMode: (mode: string) => void }}
 */
export function useDisplayMode() {
  const [displayMode] = useState(readDisplayMode);

  const setDisplayMode = useCallback((nextMode) => {
    writeDisplayMode(nextMode);
    applyDisplayMode(nextMode);
    window.location.reload();
  }, []);

  return { displayMode, setDisplayMode };
}
