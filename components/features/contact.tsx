"use client";

import React, { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Send, Phone, Mail, MapPin, Calendar, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { DatePicker } from "@/components/ui/date-picker";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/constants";
import { trackEvent, normalizePhone } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { HONEYPOT_FIELD } from "@/lib/contact-guard";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ime mora imati najmanje 2 znaka")
    .max(100, "Ime može imati najviše 100 znakova"),
  email: z.string().trim().max(254, "Email je predugačak").email("Unesite ispravnu email adresu"),
  phone: z.string().max(30, "Telefon je predugačak").optional(),
  eventType: z.string().min(1, "Odaberite vrstu događaja"),
  eventDate: z.string().optional(),
  message: z.string().max(5000, "Poruka može imati najviše 5000 znakova").optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

/** All fields empty (the event type keeps the landing page default). */
const emptyForm = (eventType: string): ContactFormData => ({
  name: "",
  email: "",
  phone: "",
  eventType,
  eventDate: "",
  message: "",
});

const eventTypes = [
  { value: "vjencanje", label: "Vjenčanje" },
  { value: "rodendan", label: "Rođendan" },
  { value: "korporativni", label: "Korporativni event" },
  { value: "djevojacka-momacka", label: "Djevojačka / momačka večer" },
  { value: "klub", label: "Klub / Festival" },
  { value: "privatna-zabava", label: "Privatna zabava" },
  { value: "ostalo", label: "Ostalo" },
];

const contactCards = [
  { icon: Phone, label: "Telefon", value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
  { icon: MapPin, label: "Lokacija", value: "Zagreb", href: null },
];

export function Contact({ defaultEventType = "" }: { defaultEventType?: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Spam protection: when the form appeared (set in an effect – NOT during render, which also runs on the server)
  // and the hidden honeypot field (uncontrolled, read via ref on submit).
  const startedAt = useRef<number | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: emptyForm(defaultEventType),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          attribution: getAttribution(),
          [HONEYPOT_FIELD]: honeypotRef.current?.value ?? "",
          elapsedMs: startedAt.current === null ? 0 : Date.now() - startedAt.current,
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Conversion event – fired ONLY on a successful send, and never for a discarded (spam) submission.
        // user_data (email/phone) is meant for the Google Ads conversion tag (enhanced conversions)
        // only; in GTM it must NOT be forwarded to GA4 (PII is forbidden there).
        if (!result.discarded) {
          trackEvent("generate_lead", {
            form_name: "kontakt",
            event_type: data.eventType,
            value: 50,
            currency: "EUR",
            user_data: {
              email: data.email.trim().toLowerCase(),
              phone_number: normalizePhone(data.phone),
            },
          });
        }
        toast.success("Poruka uspješno poslana!", {
          description: "Javit ću vam se u najkraćem mogućem roku.",
        });
        // Every field must be listed: a partial reset() leaves the other inputs filled in.
        reset(emptyForm(defaultEventType));
      } else {
        toast.error("Greška pri slanju", {
          description: result.error || "Pokušajte ponovo kasnije.",
        });
      }
    } catch {
      toast.error("Greška pri slanju", {
        description: "Provjerite internet vezu i pokušajte ponovo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const ContactCard = ({ icon: Icon, label, value, href }: { icon: typeof Phone; label: string; value: string; href: string | null }) => {
    const content = (
      <div className="card-transparent flex items-center gap-4 p-4 rounded-2xl relative overflow-hidden group">
        <div className="relative z-10 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div className="relative z-10 min-w-0">
          <div className="font-medium">{label}</div>
          <div className="text-muted-foreground">{value}</div>
        </div>
      </div>
    );

    return href ? (
      <a href={href} className="block">
        {content}
      </a>
    ) : (
      content
    );
  };

  return (
    <section id="kontakt" className="py-24 md:py-32">
      <div className="content-width">
        <SectionHeading
          badge="Kontakt"
          title="Kontaktirajte me"
          subtitle="Imate pitanja ili želite rezervirati termin? Javite mi se!"
          centered={false}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-3xl md:text-4xl font-bold">
                Dogovorimo se!
              </h3>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                Ispunite formu ili me kontaktirajte direktno. Odgovorit ću vam 
                unutar 24 sata s detaljima i ponudom prilagođenom vašem događaju.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {contactCards.map((card) => (
                <ContactCard key={card.label} {...card} />
              ))}
            </div>

            {/* Availability Note */}
            <div className="p-5 rounded-xl bg-primary/10 border border-primary/20">
              <div className="flex items-start gap-3">
                <Calendar className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-lg">Dostupnost 2027</div>
                  <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
                    Većina termina u 2027. je još slobodna. Javite se na vrijeme i osigurajte svoj datum.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-6 md:p-8 rounded-2xl card-transparent relative overflow-hidden">
            <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 space-y-5">
              {/* Spam trap: invisible to people, bots fill it. Do not use display:none – some bots skip such fields. */}
              <div
                aria-hidden="true"
                style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}
              >
                <label htmlFor={HONEYPOT_FIELD}>Ostavite ovo polje prazno</label>
                <input
                  ref={honeypotRef}
                  id={HONEYPOT_FIELD}
                  name={HONEYPOT_FIELD}
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  defaultValue=""
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Ime i prezime *</Label>
                  <Input
                    id="name"
                    placeholder="Ivan Horvat"
                    {...register("name")}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ivan@gmail.com"
                    {...register("email")}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon (za brži odgovor)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+385 99 123 4567"
                    {...register("phone")}
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="eventDate">Datum događaja</Label>
                  <Controller
                    name="eventDate"
                    control={control}
                    render={({ field }) => (
                      <DatePicker
                        id="eventDate"
                        name={field.name}
                        ref={field.ref}
                        value={field.value ?? ""}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        placeholder="dd.mm.gggg."
                      />
                    )}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="eventType">Vrsta događaja *</Label>
                <Controller
                  name="eventType"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="eventType"
                      name={field.name}
                      ref={field.ref}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      options={eventTypes}
                      placeholder="Odaberite vrstu događaja"
                      aria-invalid={!!errors.eventType}
                    />
                  )}
                />
                {errors.eventType && (
                  <p className="text-sm text-destructive">{errors.eventType.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Poruka</Label>
                <Textarea
                  id="message"
                  placeholder="Opišite svoj događaj, posebne želje, broj gostiju..."
                  rows={4}
                  {...register("message")}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="text-sm text-destructive">{errors.message.message}</p>
                )}
              </div>

              <p className="text-sm text-center text-muted-foreground">
                Odgovor s ponudom unutar 24 h · bez obveze
              </p>

              <Button
                type="submit"
                size="lg"
                className="w-full hover-scale ripple-effect"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Šaljem...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Pošalji upit
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Slanjem obrasca pristajete na našu{" "}
                <Link
                  href="/privatnost"
                  className="text-[#2563EB] underline underline-offset-2 transition-colors duration-300 hover:text-blue-400 focus-visible:text-blue-400"
                >
                  politiku privatnosti
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
