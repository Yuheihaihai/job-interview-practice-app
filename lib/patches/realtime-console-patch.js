// lib/patches/realtime-console-patch.js

/**
 * Safely patch console.error to show extra info, then call the original method.
 */
export function patchConsoleError() {
    if (typeof window === 'undefined') {
      // We’re on the server or an environment without `window`; do nothing.
      return;
    }
  
    // Check if console exists and console.error is indeed a function.
    if (!window.console || typeof window.console.error !== 'function') {
      return;
    }
  
    // Capture the original console.error function.
    const origConsoleError = window.console.error;
  
    // Override console.error with our custom logic.
    window.console.error = function patchedError(...args) {
      // 1. Do your custom dev logic here (e.g., track errors in dev overlay).
  
      // 2. Then call the original console.error:
      origConsoleError.apply(window.console, args);
    };
  }
