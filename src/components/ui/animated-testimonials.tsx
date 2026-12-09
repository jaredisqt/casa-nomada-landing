"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Quote } from "lucide-react"
import { m } from "framer-motion"
import { useEffect, useState } from "react"

export interface Testimonial {
  id: number | string
  name: string
  role: string
  company: string
  content: string
  avatar: string
}

export interface AnimatedTestimonialsProps {
  title?: string
  subtitle?: string
  testimonials?: Testimonial[]
  autoRotateInterval?: number
  className?: string
}

export function AnimatedTestimonials({
  title = "Loved by the community",
  subtitle = "Don't just take our word for it. See what developers and companies have to say about our starter template.",
  testimonials = [],
  autoRotateInterval = 6000,
  className,
}: AnimatedTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  // Auto rotate testimonials
  useEffect(() => {
    if (autoRotateInterval <= 0 || testimonials.length <= 1) return

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, autoRotateInterval)

    return () => clearInterval(interval)
  }, [autoRotateInterval, testimonials.length])

  if (testimonials.length === 0) {
    return null
  }

  return (
    <section id="testimonials" className={`py-28 lg:py-32 overflow-hidden bg-transparent ${className || ""}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 gap-16 w-full lg:grid-cols-2 lg:gap-24">
          {/* Left side: Heading and navigation */}
          <div className="flex flex-col justify-center">
            <div className="space-y-6">
              <h2 className="font-bricolage text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-[var(--text-primary)]">{title}</h2>

              <p className="max-w-[600px] text-[var(--text-secondary)] text-lg leading-relaxed">{subtitle}</p>

              <div className="flex items-center gap-3 pt-4">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIndex === index ? "w-10 bg-[var(--accent)]" : "w-2.5 bg-[var(--border)]"
                    }`}
                    aria-label={`View testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right side: testimonios */}
          <div className="relative h-full lg:mr-10 min-h-[420px] sm:min-h-[380px] md:min-h-[400px]">
            {testimonials.map((testimonial, index) => (
              <m.div
                key={testimonial.id}
                className="absolute inset-0"
                initial={{ opacity: 0, x: 100 }}
                animate={{
                  opacity: activeIndex === index ? 1 : 0,
                  x: activeIndex === index ? 0 : 100,
                  scale: activeIndex === index ? 1 : 0.9,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                style={{ zIndex: activeIndex === index ? 10 : 0 }}
              >
                <div className="h-full flex flex-col border-t border-[var(--border)] pt-10 group">
                  <div className="relative mb-6 flex-1">
                    <Quote className="absolute -top-4 -left-4 h-12 w-12 text-[var(--border)] rotate-180 -z-10 transition-colors" />
                    <blockquote className="relative z-10 font-awesome-serif text-xl font-normal leading-relaxed text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">&ldquo;{testimonial.content}&rdquo;</blockquote>
                  </div>

                  <Separator className="my-4 bg-[var(--border)]" />

                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border border-[var(--border)]">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback className="text-[var(--text-secondary)] bg-[var(--bg-secondary)]">{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-bricolage font-bold text-[var(--text-primary)] transition-colors">{testimonial.name}</h3>
                      <p className="text-sm text-[var(--text-muted)] group-hover:text-[var(--text-secondary)] transition-colors">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </m.div>
            ))}

          </div>
        </div>

      </div>
    </section>
  )
}
