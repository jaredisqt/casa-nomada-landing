"use client";

import { Quote } from "lucide-react";
import { m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

export interface Testimonial {
  id: number | string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface AnimatedTestimonialsProps {
  title?: string;
  subtitle?: string;
  testimonials?: Testimonial[];
  autoRotateInterval?: number;
  className?: string;
}

function TestimonialAvatar({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] text-sm font-semibold text-[var(--text-secondary)]">
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        name.charAt(0)
      )}
    </span>
  );
}

export function AnimatedTestimonials({
  title = "Loved by the community",
  subtitle = "Don't just take our word for it. See what developers and companies have to say about our starter template.",
  testimonials = [],
  autoRotateInterval = 6000,
  className,
}: AnimatedTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-rotar solo cuando la sección es visible y sin reduced motion
  useEffect(() => {
    if (!inView || reduce || autoRotateInterval <= 0 || testimonials.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, autoRotateInterval);

    return () => window.clearInterval(interval);
  }, [inView, reduce, autoRotateInterval, testimonials.length]);

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={`py-28 lg:py-32 overflow-hidden bg-transparent ${className || ""}`}
    >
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
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-[width,background-color] duration-300 ${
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

                  <hr className="my-4 border-0 h-px w-full bg-[var(--border)]" />

                  <div className="flex items-center gap-4">
                    <TestimonialAvatar src={testimonial.avatar} name={testimonial.name} />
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
  );
}
