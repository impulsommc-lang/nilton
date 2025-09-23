"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { QuoteForm } from "./quote-form"

interface QuoteButtonProps {
  children: React.ReactNode
  className?: string
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg"
}

export function QuoteButton({ children, className, variant = "default", size = "default" }: QuoteButtonProps) {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsFormOpen(true)} className={className} variant={variant} size={size}>
        {children}
      </Button>

      <QuoteForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </>
  )
}
