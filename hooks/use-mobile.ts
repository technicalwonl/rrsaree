import { useState, useEffect } from "react"

const MOBILE_BREAKPOINT = 768
const TABLET_BREAKPOINT = 1024

/**
 * Hook to detect if the current viewport is mobile sized
 * @returns {boolean} True if the viewport is mobile sized
 */
export function useIsMobile() {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
}

/**
 * Hook to detect if the current viewport is tablet sized or smaller
 * @returns {boolean} True if the viewport is tablet sized or smaller
 */
export function useIsTablet() {
  return useMediaQuery(`(max-width: ${TABLET_BREAKPOINT - 1}px)`)
}

/**
 * Custom hook that listens for media query changes
 * @param {string} query - The media query to listen for
 * @returns {boolean} Whether the media query matches
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(false)

  useEffect(() => {
    // Only run on client-side
    if (typeof window === 'undefined') {
      return
    }

    const mediaQuery = window.matchMedia(query)
    
    // Update the state with the current value
    const updateMatches = () => setMatches(mediaQuery.matches)
    updateMatches()
    
    // Add the event listener
    mediaQuery.addEventListener('change', updateMatches)
    
    // Clean up the event listener on unmount
    return () => {
      mediaQuery.removeEventListener('change', updateMatches)
    }
  }, [query])

  return matches
}
