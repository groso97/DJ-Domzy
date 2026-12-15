import Image from "next/image";
import { Calendar, Check, Phone, Plus, Quote, Send, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { HashLink } from "@/components/shared/hash-link";
import { Contact } from "@/components/features/contact";
import { galleryImages, siteConfig, testimonials } from "@/config/constants";
import type { LandingPageData } from "@/types";

const phoneHref = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;

const stats = [
  { value: "50+", label: "Evenata" },
  { value: "8+", label: "Godina iskustva" },
  { value: "5.0", label: "Recenzije" },
];

/**
 * Template for the service landing pages (one per Google Ads ad group topic).
 * Section order: hero → benefits → reviews → gallery → how it works → FAQ → contact form.
 */
export function ServiceLanding({ data }: { data: LandingPageData }) {
  const pageTestimonials = testimonials.filter(
    (t) => t.category === data.testimonialCategory
  );
  const pageImages = data.gallerySrcs
    .map((src) => galleryImages.find((img) => img.src === src))
    .filter((img): img is (typeof galleryImages)[number] => Boolean(img));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <div className="bg-section-party relative">
        <div className="party-glow-extra" />
        <section className="relative flex items-center justify-center overflow-hidden pt-32 md:pt-40 pb-16 md:pb-24">
          <div className="absolute inset-0 z-0">
            <Image
              src="/hero-bg.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div
            className="absolute inset-0 z-[1]"
            style={{
              background:
                "linear-gradient(180deg, rgba(12, 15, 21, 0.82) 0%, rgba(12, 15, 21, 0.90) 50%, rgba(12, 15, 21, 0.96) 100%)",
            }}
          />

          <div className="content-width relative z-10 text-center mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1] text-white drop-shadow-lg">
              {data.h1}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed drop-shadow-md">
              {data.intro}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="xl" variant="glow" className="ripple-effect hover-scale">
                <HashLink href="/#kontakt" className="gap-3 flex items-center">
                  <Calendar className="h-5 w-5" />
                  Provjeri slobodan termin
                </HashLink>
              </Button>
              <Button
                asChild
                size="xl"
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-transparent hover:border-primary hover:text-primary [&:hover_svg]:text-primary hover-scale ripple-effect"
              >
                <a href={phoneHref} className="gap-3 flex items-center">
                  <Phone className="h-5 w-5" />
                  Nazovi odmah
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-10 mt-14 pt-8 border-t border-white/20 max-w-3xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl sm:text-5xl md:text-6xl font-bold text-white drop-shadow-md">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-base md:text-lg text-gray-400 mt-2">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Benefits */}
      <div className="bg-section-solid">
        <section className="py-20 md:py-28">
          <div className="content-width">
            <SectionHeading
              badge="Usluga"
              title={data.benefitsTitle}
              centered={false}
              className="mb-10 md:mb-14"
            />
            {/* One panel with a compact checklist instead of a separate box per item */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0C0F15]/80">
              <div className="h-0.5 w-full bg-linear-to-r from-transparent via-[#2563EB]/60 to-transparent" aria-hidden />
              <ul className="grid gap-x-10 gap-y-5 p-6 sm:grid-cols-2 md:p-8 lg:grid-cols-3">
                {data.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/20 text-blue-400">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    <span className="text-base leading-snug text-gray-200">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* Reviews */}
      {pageTestimonials.length > 0 && (
        <div className="bg-section-party relative">
          <div className="party-glow-extra" />
          <section className="py-20 md:py-28 relative">
            <div className="content-width">
              <SectionHeading
                badge="Recenzije"
                title="Što kažu klijenti?"
                subtitle="Recenzije zadovoljnih klijenata su moja najveća nagrada"
                centered={false}
              />
              <div className="grid gap-6 md:grid-cols-2">
                {pageTestimonials.map((t) => (
                  <Card key={t.id}>
                    <CardContent className="p-6 pt-8 md:p-8 relative">
                      <Quote className="absolute left-6 top-6 h-10 w-10 text-primary/20" aria-hidden />
                      <div className="flex gap-1 mb-5 justify-end" aria-label={`Ocjena ${t.rating} od 5`}>
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-primary fill-primary" aria-hidden />
                        ))}
                      </div>
                      <blockquote className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
                        &ldquo;{t.content}&rdquo;
                      </blockquote>
                      <div className="flex items-center gap-4 pt-5 border-t border-border">
                        <div className="h-12 w-12 shrink-0 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-lg">
                          {t.name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-base">{t.name}</div>
                          <div className="text-sm text-muted-foreground">{t.role}</div>
                          {t.location && t.date && (
                            <div className="text-sm text-muted-foreground mt-1">
                              {t.location}, {t.date}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Gallery */}
      {pageImages.length > 0 && (
        <div className="bg-section-solid">
          <section className="py-20 md:py-28">
            <div className="content-width">
              <SectionHeading
                badge="Galerija"
                title="Trenuci s nastupa"
                centered={false}
                className="mb-10 md:mb-14"
              />
              <div className="grid grid-cols-3 gap-3 md:gap-6">
                {pageImages.map((image) => (
                  <div
                    key={image.src}
                    className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-[#0C0F15]/80"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, 33vw"
                      className="object-cover object-[50%_20%]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* How it works */}
      <div className="bg-section-party relative">
        <div className="party-glow-extra" />
        <section className="py-20 md:py-28 relative">
          <div className="content-width">
            <SectionHeading
              badge="Suradnja"
              title="Kako izgleda suradnja?"
              centered={false}
              className="mb-10 md:mb-14"
            />
            {/* Process timeline: numbered steps joined by a line – vertical on mobile, horizontal from md up */}
            <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
              {data.steps.map((step, index) => {
                const isLast = index === data.steps.length - 1;
                return (
                  <li key={step.title} className="relative flex gap-4 md:block">
                    {!isLast && (
                      <span
                        aria-hidden
                        className="absolute left-5 top-12 -bottom-6 w-px bg-linear-to-b from-[#2563EB]/50 to-white/10 md:left-14 md:-right-6 md:top-5 md:bottom-auto md:h-px md:w-auto md:bg-linear-to-r"
                      />
                    )}
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/60! bg-[#0C0F15] text-sm font-semibold text-blue-300 shadow-[0_0_18px_rgba(37,99,235,0.35)]">
                      {index + 1}
                    </span>
                    <div className="pt-1.5 md:pt-0">
                      <h3 className="text-lg font-semibold text-white md:mt-5">{step.title}</h3>
                      <p className="mt-1.5 text-base leading-relaxed text-gray-400">{step.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </div>

      {/* FAQ – two columns: heading + help card on the left, divided accordion on the right */}
      <div className="bg-section-solid">
        <section className="py-20 md:py-28">
          <div className="content-width grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                badge="FAQ"
                title="Česta pitanja"
                subtitle="Odgovori na pitanja koja najčešće dobivam prije rezervacije."
                centered={false}
                className="mb-8"
              />
              <div className="hidden rounded-2xl border border-white/10 bg-[#0C0F15]/80 p-6 lg:block">
                <p className="text-lg font-semibold text-white">Niste pronašli odgovor?</p>
                <p className="mt-2 text-base leading-relaxed text-gray-400">
                  Javite se – odgovaram unutar 24 sata.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <HashLink
                    href="/#kontakt"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <Send className="h-4 w-4" aria-hidden />
                    Pošaljite upit
                  </HashLink>
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20! px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-blue-400! hover:text-blue-300"
                  >
                    <Phone className="h-4 w-4" aria-hidden />
                    Nazovite
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y overflow-hidden rounded-2xl border bg-[#0C0F15]/80">
                {data.faq.map((item) => (
                  <details
                    key={item.question}
                    // Same name = exclusive accordion: the browser closes the open item when another opens.
                    name={`faq-${data.slug}`}
                    className="faq-item group"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-5 text-left text-base font-semibold text-white transition-colors hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB] group-open:text-blue-300 md:px-6 md:text-lg [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <span
                        aria-hidden
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/40! bg-[#2563EB]/10 text-blue-400 transition-transform duration-300 group-open:rotate-45"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </summary>
                    <p className="max-w-prose px-5 pb-6 text-base leading-relaxed text-gray-400 md:px-6">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Contact form with the event type preselected */}
      <div className="bg-section-party relative">
        <div className="party-glow-extra" />
        <Contact defaultEventType={data.defaultEventType} />
      </div>
    </>
  );
}
