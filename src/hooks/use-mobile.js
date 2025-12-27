import * as React from "react";

const MOBILE_BREAKPOINT = 768;

/**
 * A hook to detect if the user is on a mobile device.
 * Optimized for performance using native Media Query Listeners.
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(undefined);

  React.useEffect(() => {
    // Create a media query list
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    
    // Update state based on the initial match
    setIsMobile(mql.matches);

    // Modern handler for media query changes
    const onChange = (e) => {
      setIsMobile(e.matches);
    };

    // Listen for changes (e.g., rotating a tablet or resizing a browser)
    mql.addEventListener("change", onChange);
    
    // Clean up the listener on unmount
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Use double-negation to ensure we return a clean boolean
  return !!isMobile;
}