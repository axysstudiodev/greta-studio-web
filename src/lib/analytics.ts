declare global {
  interface Window {
    umami?: {
      track: (
        eventName: string,
        eventData?: Record<string, string | number | boolean>
      ) => void;
    };
  }
}

/**
 * Fires a cookie-free conversion event to Umami if configured in production.
 */
export function trackEvent(
  eventName: string,
  eventData?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || !window.umami?.track) {
    return;
  }
  try {
    window.umami.track(eventName, eventData);
  } catch {
    // Never block user interaction on analytics failure
  }
}
