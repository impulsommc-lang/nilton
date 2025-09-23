"use client"

import { useEffect } from "react"

declare global {
  interface Window {
    fbq: any
  }
}

export function FacebookPixel() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "PageView")
    }
  }, [])

  return null
}

export function useFacebookPixel() {
  const trackEvent = (eventName: string, parameters?: any) => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", eventName, parameters)
    }
  }

  const trackCustomEvent = (eventName: string, parameters?: any) => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("trackCustom", eventName, parameters)
    }
  }

  return { trackEvent, trackCustomEvent }
}
