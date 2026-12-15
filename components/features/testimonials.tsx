"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { testimonials } from "@/config/constants";
import { useIntersectionObserver } from "@/hooks";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sectionRef, isSectionVisible] = useIntersectionObserver<HTMLElement>({ threshold: 0.2, triggerOnce: true });
  const autoSlideRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  // Cards visible at once: 1 on mobile, 2 from md (768px) up.
  const [perView, setPerView] = useState(1);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setPerView(mq.matches ? 2 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Last start position that still shows `perView` whole cards (no half card, no empty slot).
  const maxIndex = Math.max(0, testimonials.length - perView);
  const activeIndex = Math.min(currentIndex, maxIndex);

  // Auto-slide only - no user control. After the last full pair it starts again from the beginning.
  useEffect(() => {
    if (isSectionVisible) {
      autoSlideRef.current = setInterval(() => {
        setCurrentIndex((prev) => (Math.min(prev, maxIndex) >= maxIndex ? 0 : prev + 1));
      }, 9000);
    }

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }
    };
  }, [isSectionVisible, maxIndex]);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      <div className="content-width">
        <SectionHeading
          badge="Recenzije"
          title="Što kažu klijenti?"
          subtitle="Recenzije zadovoljnih klijenata su moja najveća nagrada"
          centered={false}
        />

        {/* Carousel - auto only, no arrows. On mobile: 1 card full width; on desktop: 2 cards */}
        <div className="relative mt-12 overflow-hidden">
          {/* One step = one card + the gap (1.5rem from md). % in translate is the track width = the visible area. */}
          <div
            className="flex w-full gap-0 md:gap-6 transition-transform duration-500 ease-in-out [transform:translateX(calc(var(--slide)*-100%))] md:[transform:translateX(calc(var(--slide)*(-50%-0.75rem)))]"
            style={{ "--slide": activeIndex } as React.CSSProperties}
          >
            {testimonials.map((testimonial, index) => (
              <Card
                key={testimonial.id}
                className={`relative shrink-0 basis-full md:basis-[calc(50%-0.75rem)] ${
                  isSectionVisible ? 'animate-carousel-slide' : 'opacity-0'
                }`}
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  willChange: 'transform, opacity'
                }}
              >
                <CardContent className="pt-8 pl-8 pr-8 pb-8 relative">
                  <Quote className="absolute left-6 top-6 h-10 w-10 text-primary/20" aria-hidden />
                  {/* Stars - fill one by one, blue, stay visible - moved to right */}
                  <div className="flex gap-1 mb-5 justify-end">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 text-primary fill-primary animate-star-fill-one opacity-0"
                        style={{ 
                          animationDelay: `${0.4 + i * 0.15}s`,
                          animationFillMode: 'forwards',
                        }}
                      />
                    ))}
                  </div>

                  <blockquote className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
                    &ldquo;{testimonial.content}&rdquo;
                  </blockquote>

                  <div className="flex items-center gap-4 pt-5 border-t border-border">
                    <div className="h-12 w-12 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-base">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                      {testimonial.location && testimonial.date && (
                        <div className="text-sm text-muted-foreground mt-1">
                          {testimonial.location}, {testimonial.date}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
