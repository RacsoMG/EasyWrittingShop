import { Monitor, Smartphone } from "lucide-react";

import { useDisplayMode } from "@/hooks/use-display-mode";
import { DISPLAY_MODES } from "@/lib/display-mode";
import { cn } from "@/lib/utils";

/**
 * Switch between the automatic responsive layout and the forced desktop layout.
 *
 * In auto mode the control only shows below the `lg` breakpoint: at desktop widths
 * the desktop layout is already rendered, so the option would be a no-op. In desktop
 * mode it is always shown so the user can return to the responsive layout.
 *
 * @param {{ className?: string }} props
 */
export default function DisplayModeToggle({ className }) {
  const { displayMode, setDisplayMode } = useDisplayMode();
  const isDesktopForced = displayMode === DISPLAY_MODES.DESKTOP;

  const Icon = isDesktopForced ? Smartphone : Monitor;
  const label = isDesktopForced ? "Mobile Version" : "Desktop Version";
  const description = isDesktopForced
    ? "Desktop version active. Switch back to the automatic mobile-friendly layout."
    : "View the desktop version of this site.";

  return (
    <button
      type="button"
      onClick={() =>
        setDisplayMode(isDesktopForced ? DISPLAY_MODES.AUTO : DISPLAY_MODES.DESKTOP)
      }
      title={description}
      className={cn(
        "inline-flex items-center gap-2 min-h-11 rounded-md text-sm transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current",
        !isDesktopForced && "lg:hidden",
        className,
      )}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
      {label}
    </button>
  );
}
