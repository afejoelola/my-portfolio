// components/FadeInSection.tsx
'use client'

import { useEffect, useRef, useState } from 'react'

interface FadeInSectionProps {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
}

export default function FadeInSection({ 
  children, 
  delay = 0, 
  direction = 'up' 
}: FadeInSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const domRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting))
    }, { threshold: 0.1 })

    const current = domRef.current
    if (current) observer.observe(current)

    return () => {
      if (current) observer.unobserve(current)
    }
  }, [])

  const getDirectionClass = () => {
    switch(direction) {
      case 'up': return 'fade-up'
      case 'down': return 'fade-down'
      case 'left': return 'fade-left'
      case 'right': return 'fade-right'
      default: return 'fade-up'
    }
  }

  return (
    <div
      ref={domRef}
      className={`fade-section ${getDirectionClass()} ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}