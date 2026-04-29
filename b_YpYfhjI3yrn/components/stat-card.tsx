"use client"

import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  value: number
  suffix?: string
  label: string
  icon?: React.ReactNode
  className?: string
}

export function StatCard({ value, suffix = "", label, icon, className }: StatCardProps) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const stepValue = value / steps
    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      setCount(Math.min(Math.round(stepValue * currentStep), value))

      if (currentStep >= steps) {
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, value])

  return (
    <div
      ref={ref}
      className={cn(
        "text-center p-6 rounded-2xl bg-background border border-border/50",
        className
      )}
    >
      {icon && (
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
          {icon}
        </div>
      )}
      <p className="text-4xl lg:text-5xl font-bold text-primary">
        {count.toLocaleString("fr-FR")}
        {suffix}
      </p>
      <p className="mt-2 text-muted-foreground">{label}</p>
    </div>
  )
}
