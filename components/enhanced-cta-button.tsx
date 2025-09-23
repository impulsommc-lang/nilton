"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { useFacebookPixel } from "@/components/facebook-pixel"

interface EnhancedCTAButtonProps {
  children: React.ReactNode
  href: string
  eventName?: string
  eventParams?: any
  className?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
}

export function EnhancedCTAButton({
  children,
  href,
  eventName = "Lead",
  eventParams = {},
  className,
  variant = "default",
}: EnhancedCTAButtonProps) {
  const { trackEvent } = useFacebookPixel()

  const handleClick = () => {
    trackEvent(eventName, {
      content_name: "AMADA S-2532 Guillotina Hidráulica",
      content_category: "Industrial Machinery",
      value: 9500,
      currency: "USD",
      ...eventParams,
    })

    window.open(href, "_blank", "noopener,noreferrer")
  }

  return (
    <Button onClick={handleClick} className={className} variant={variant}>
      {children}
    </Button>
  )
}
