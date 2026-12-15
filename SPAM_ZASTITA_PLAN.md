# Zaštita kontakt forme od spama – analiza i plan implementacije

> Datum: 15.12.2026. · Projekt: djdomza-eventi.hr (Next.js 16, App Router, Vercel, Resend, zod 3, react-hook-form)
> Namijenjeno: developeru / AI agentu koji implementira. Odluke u sekciji 3 su donesene – ne otvarati ih ponovno.

---

## 1. Cilj

Zaustaviti obične spam botove na kontakt formi **bez ikakve promjene za stvarne posjetitelje** (bez captche, bez dodatnog koraka) i spriječiti da spam:

1. stigne klijentu kao „novi upit“ na email,
2. potroši dnevnu kvotu Resenda (pa pravi upiti ne bi stigli),
3. **pokrene konverziju `generate_lead`** u Google Adsu – lažne konverzije kvare optimizaciju kampanja i najskuplja su posljedica.

Tri mjere: **skriveno polje (honeypot)**, **provjera vremena ispunjavanja**, **strože granice ulaznih podataka na serveru**.

---

## 2. Analiza trenutnog stanja

### 2.1 Tok slanja
1. `components/features/contact.tsx` – klijentska forma (react-hook-form + zod). Koristi se na početnoj (`app/page.tsx:61`) i na 4 landing stranice (`components/features/service-landing.tsx:291`, s `defaultEventType`).
2. `onSubmit` (`contact.tsx:65`) šalje `POST /api/contact` s `{ ...data, attribution: getAttribution() }`.
3. Ako je odgovor `result.success`, **odmah poziva `trackEvent("generate_lead", …)`** (`contact.tsx:77–90`) → GTM → Google Ads konverzija (50 €) + GA4 + poboljšane konverzije (email/telefon).
4. `app/api/contact/route.ts` – `POST` (`route.ts:~172`) parsira JSON, validira `contactSchema` (`route.ts:7–15`) i šalje email preko Resenda klijentu (`to` je fiksan; `replyTo` je email iz forme).

### 2.2 Što nedostaje
| # | Problem | Gdje | Posljedica |
|---|---|---|---|
| 1 | Nema nikakve zaštite od botova (honeypot, provjera vremena, rate limit) | forma + API | Svaki bot koji pošalje POST dobije email do klijenta |
| 2 | Bot koji ispunjava formu u pravom pregledniku (izvršava JS) dobiva `success: true` | `contact.tsx:77` | **Lažna `generate_lead` konverzija u Adsu** |
| 3 | `name` nema gornju granicu | `route.ts:8` | Ogroman tekst u naslovu i tijelu emaila |
| 4 | `phone` nema granicu | `route.ts:10` | isto |
| 5 | `email` nema gornju granicu | `route.ts:9` | isto |
| 6 | `eventType` prihvaća bilo koji string (`min(1)`) | `route.ts:11` | U email ulazi proizvoljan tekst (escapan je, ali nepotrebno) |
| 7 | `eventDate` prihvaća bilo koji string | `route.ts:12` | isto; DatePicker uvijek šalje `YYYY-MM-DD` ili `""` (`components/ui/date-picker.tsx:14`) |
| 8 | `attribution` je `z.record(...)` – **neograničen broj ključeva** | `route.ts:14` | Zahtjev s tisućama ključeva prolazi validaciju |
| 9 | Nema ograničenja veličine tijela zahtjeva | `route.ts` (`request.json()`) | Veliki zahtjevi troše vrijeme funkcije |

Što je već dobro (ne dirati): `escapeHtml` za sve korisničke podatke u emailu; uklanjanje prijeloma redaka iz `name` u naslovu emaila (`route.ts:~194`); `to` je fiksan (API se ne može zloupotrijebiti za slanje trećima); `message` ima `max(5000)`.

### 2.3 Postojeći klijentski schema (mora ostati usklađen sa serverom)
`contact.tsx:21–28` – isti oblik kao na serveru, bez `attribution`. Vrste događaja (`contact.tsx:32–40`) = ključevi `eventTypeLabels` (`route.ts:17–25`): `vjencanje`, `rodendan`, `korporativni`, `djevojacka-momacka`, `klub`, `privatna-zabava`, `ostalo`.

### 2.4 Atribucija (relevantno za granice)
`lib/attribution.ts` šalje samo ove ključeve: `gclid`, `gbraid`, `wbraid`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `landing_page`, `captured_at`, `ad_click` (vrijednosti već skraćene na 200 znakova). Server ih čita u `buildSourceText` (`route.ts:~38`). **Ne mijenjati logiku privole u `lib/attribution.ts`** (gclid samo uz privolu za oglašavanje – namjerno, commit `8174ae8`).

---

## 3. Odluke (donesene – ne mijenjati)

1. **Bez vidljive captche i bez Google reCAPTCHA.** Razlozi: smanjuje broj upita (većina prometa iz oglasa je mobilna); reCAPTCHA postavlja Googleove kolačiće prije privole (GDPR), a ako se blokira do privole, forma ne radi onima koji kliknu „Odbij“.
2. **Spam se odbacuje tiho:** server vraća **HTTP 200** s `{ success: true, discarded: true, message: "Poruka uspješno poslana!" }`, **ne šalje email** i zapisuje jedan `console.warn` s razlogom (bez osobnih podataka). Posjetitelj vidi isti „uspjeh“ kao inače.
3. **Klijent ne smije pokrenuti `generate_lead` ako je `discarded: true`.** Toast uspjeha se i dalje prikazuje.
4. **Nedostaje li polje s vremenom ispunjavanja → HTTP 400 s vidljivom porukom** („Osvježite stranicu i pokušajte ponovno.“), **ne tiho odbacivanje.** Razlog: korisnik s karticom otvorenom prije deploya (stari JS) ne smije izgubiti upit bez ikakve poruke.
5. **Bez rate limitinga u memoriji funkcije** – na Vercelu (serverless) nije pouzdan. Ako zatreba, rješava se kasnije (sekcija 8).
6. **Cloudflare Turnstile se NE dodaje sada** – tek ako se spam pojavi i uz ove mjere (sekcija 8).
7. **Politika privatnosti se ne mijenja** – honeypot i vrijeme ispunjavanja ne obrađuju dodatne osobne podatke i ne spremaju ništa u preglednik.

---

## 4. Implementacija

Redoslijed: 4.1 → 4.2 → 4.3 → 4.4. Ukupno ~30–45 min + testiranje.

### 4.1 Nova datoteka `lib/contact-guard.ts` – zajedničke konstante

Jedno mjesto za vrijednosti koje koriste i klijent i server:

```ts
/** Spam protection for the contact form – shared by the client form and the API route. */

/** Hidden field that people never see and bots tend to fill. Name chosen so browsers do not autofill it. */
export const HONEYPOT_FIELD = "nadimak";

/** Submissions faster than this after the form mounted are treated as bots. Do not raise above ~3 s. */
export const MIN_FILL_MS = 3000;

/** Upper bound for the raw request body (bytes). A real enquiry is a few KB at most. */
export const MAX_BODY_BYTES = 20_000;

export const EVENT_TYPES = [
  "vjencanje",
  "rodendan",
  "korporativni",
  "djevojacka-momacka",
  "klub",
  "privatna-zabava",
  "ostalo",
] as const;
```

Napomene:
- **Naziv honeypot polja ne smije biti nešto što preglednik ili upravitelj lozinki automatski ispunjava** (`website`, `url`, `company`, `organization`, `address`, `fax`, `email2` i sl.) – inače bi se pravi upiti tiho odbacivali. `nadimak` nije tip automatskog ispunjavanja.
- `EVENT_TYPES` mora odgovarati `eventTypes` u `contact.tsx:32–40` i ključevima `eventTypeLabels` u `route.ts:17–25`. Po želji `eventTypeLabels` tipizirati kao `Record<(typeof EVENT_TYPES)[number], string>` da TypeScript uhvati neusklađenost.

### 4.2 Klijent – `components/features/contact.tsx`

1. **Vrijeme početka** – zabilježiti kad se forma prikaže u pregledniku:
   ```ts
   const startedAt = useRef<number | null>(null);
   useEffect(() => {
     startedAt.current = Date.now();
   }, []);
   ```
   ⚠️ **Ne** postavljati `Date.now()` u inicijalizatoru `useRef(Date.now())` niti tijekom rendera – komponenta se renderira i na serveru (SSR), pa bi to bilo vrijeme servera / hidratacije.

2. **Honeypot polje** – nekontrolirano (izvan react-hook-forma i izvan zod schema forme), čita se preko `ref` pri slanju:
   ```tsx
   const honeypotRef = useRef<HTMLInputElement>(null);
   …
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
   ```
   - Smjestiti unutar `<form>` (npr. odmah iza otvarajućeg taga, `contact.tsx:~176`).
   - **Ne** koristiti `display: none`, `hidden` atribut ni `type="hidden"` – dio botova takva polja preskače.
   - `tabIndex={-1}` + `aria-hidden` → tipkovnica i čitači zaslona ga preskaču.
   - Forma ima `relative` roditelja s `overflow-hidden` (`contact.tsx:~175`), pa apsolutno pozicionirani wrapper ne smije izazvati horizontalni scroll – provjeriti na 375 px.

3. **Tijelo zahtjeva** u `onSubmit` (`contact.tsx:69–73`):
   ```ts
   body: JSON.stringify({
     ...data,
     attribution: getAttribution(),
     [HONEYPOT_FIELD]: honeypotRef.current?.value ?? "",
     elapsedMs: startedAt.current === null ? 0 : Date.now() - startedAt.current,
   }),
   ```
   (`elapsedMs` se šalje kao trajanje, ne kao apsolutno vrijeme – izbjegava razliku satova klijenta i servera.)

4. **Konverzija samo za stvarno prihvaćen upit** (`contact.tsx:77`):
   ```ts
   if (result.success) {
     if (!result.discarded) {
       trackEvent("generate_lead", { … }); // postojeći poziv, nepromijenjen
     }
     toast.success(…);  // isto kao sada – posjetitelj ne vidi razliku
     reset(…);
   }
   ```

5. **Uskladiti klijentski zod schema** (`contact.tsx:21–28`) s novim granicama servera (4.3), s porukama na hrvatskom, da korisnik vidi grešku uz polje umjesto općeg toasta:
   - `name`: `.trim().min(2, …).max(100, "Ime može imati najviše 100 znakova")`
   - `email`: `.trim().max(254, "Email je predugačak").email(…)`
   - `phone`: `.max(30, "Telefon je predugačak").optional()`
   - ostalo kao sada.

6. Ako postoji tip odgovora `ContactResponse` u `types/index.ts`, dodati `discarded?: boolean`.

### 4.3 Server – `app/api/contact/route.ts`

1. **Ograničenje veličine tijela** – umjesto `await request.json()`:
   ```ts
   const raw = await request.text();
   if (raw.length > MAX_BODY_BYTES) {
     return NextResponse.json({ success: false, error: "Zahtjev je prevelik." }, { status: 413 });
   }
   let body: unknown;
   try {
     body = JSON.parse(raw);
   } catch {
     return NextResponse.json({ success: false, error: "Neispravan zahtjev." }, { status: 400 });
   }
   ```

2. **Stroži schema** (`route.ts:7–15`):
   ```ts
   const optionalText = (max: number) => z.string().max(max).optional();

   const attributionSchema = z
     .object({
       gclid: optionalText(500),
       gbraid: optionalText(500),
       wbraid: optionalText(500),
       utm_source: optionalText(500),
       utm_medium: optionalText(500),
       utm_campaign: optionalText(500),
       utm_term: optionalText(500),
       utm_content: optionalText(500),
       landing_page: optionalText(500),
       captured_at: optionalText(500),
       ad_click: optionalText(10),
     })
     .optional(); // zod 3 object po zadanom odbacuje nepoznate ključeve (strip)

   const contactSchema = z.object({
     name: z.string().trim().min(2, "Ime mora imati najmanje 2 znaka").max(100, "Ime može imati najviše 100 znakova"),
     email: z.string().trim().max(254, "Email je predugačak").email("Unesite ispravnu email adresu"),
     phone: z.string().max(30, "Telefon je predugačak").optional(),
     eventType: z.enum(EVENT_TYPES, { errorMap: () => ({ message: "Odaberite vrstu događaja" }) }),
     eventDate: z
       .string()
       .regex(/^\d{4}-\d{2}-\d{2}$/, "Neispravan datum")
       .or(z.literal(""))
       .optional(),
     message: z.string().max(5000, "Poruka može imati najviše 5000 znakova").optional(),
     attribution: attributionSchema,
     [HONEYPOT_FIELD]: z.string().max(1000).optional(),
     elapsedMs: z.number({
       required_error: "Osvježite stranicu i pokušajte ponovno.",
       invalid_type_error: "Osvježite stranicu i pokušajte ponovno.",
     }).int().nonnegative(),
   });
   ```
   - Postojeći `catch` za `z.ZodError` (`route.ts:~214`) već vraća 400 s prvom porukom – tako nastaje vidljiva poruka za odluku 3.4.
   - `buildSourceText` čita `attribution` kao `Record<string, string>` – prilagoditi tip parametra (npr. `z.infer<typeof attributionSchema>`) ili ukloniti `undefined` vrijednosti prije poziva. Ponašanje emaila („Izvor upita“) mora ostati identično.

3. **Provjera spama – nakon validacije, prije Resenda:**
   ```ts
   const spamReason =
     (validatedData[HONEYPOT_FIELD] ?? "").trim() !== ""
       ? "honeypot"
       : validatedData.elapsedMs < MIN_FILL_MS
         ? "too_fast"
         : null;

   if (spamReason) {
     // No personal data in logs – only the reason, so the spam rate can be watched in Vercel logs.
     console.warn(`[contact] spam odbačen: ${spamReason}`);
     return NextResponse.json(
       { success: true, discarded: true, message: "Poruka uspješno poslana!" },
       { status: 200 },
     );
   }
   ```
   - Honeypot i `elapsedMs` **ne ulaze** u email ni u `buildEmailHtml`.
   - Redoslijed je bitan: prvo veličina → JSON → schema → spam provjera → Resend.

### 4.4 Dokumentacija
- U `GOOGLE_ADS_PLAN.md`, u listi **PREOSTALO** (sekcija STATUS), dodati stavku pod „5. Kasnije“ ili kao gotovo: zaštita forme (honeypot `nadimak`, `MIN_FILL_MS` 3000, granice), datum i commit; te podsjetnik „2–4 tjedna nakon pokretanja kampanja pogledati Vercel logove za `[contact] spam odbačen`“.
- ⚠️ U radnom direktoriju mogu postojati **necommitane izmjene** u `GOOGLE_ADS_PLAN.md` i `GOOGLE_ADS_KAMPANJE.md` – ne vraćati ih i ne prepisivati; samo dodati svoju stavku.

---

## 5. Testiranje

U projektu nema test frameworka – testira se `curl`-om i u pregledniku.

### 5.1 Lokalno, bez slanja pravih emailova
Pokrenuti s lažnim ključem: `RESEND_API_KEY=re_dummy npm run dev`.
Trik: zahtjev koji **prođe** sve provjere stiže do Resenda i s lažnim ključem vraća **500 „Greška pri slanju emaila“**; odbačeni spam vraća **200 + `discarded: true`** bez poziva Resendu. Tako se sve grane provjere bez ijednog pravog emaila.

```bash
U=http://localhost:3000/api/contact
H='Content-Type: application/json'
OK='"name":"Test Osoba","email":"test@example.com","eventType":"vjencanje","eventDate":"","message":"test"'

# 1. Valjan upit → prolazi do Resenda (500 s lažnim ključem; 200 s pravim)
curl -s -w ' %{http_code}\n' -H "$H" -d "{$OK,\"nadimak\":\"\",\"elapsedMs\":8000}" $U
# 2. Honeypot ispunjen → 200, discarded:true, u logu "[contact] spam odbačen: honeypot"
curl -s -w ' %{http_code}\n' -H "$H" -d "{$OK,\"nadimak\":\"http://spam\",\"elapsedMs\":8000}" $U
# 3. Prebrzo → 200, discarded:true, log "too_fast"
curl -s -w ' %{http_code}\n' -H "$H" -d "{$OK,\"nadimak\":\"\",\"elapsedMs\":500}" $U
# 4. Nema elapsedMs (stari klijent / izravni POST) → 400 "Osvježite stranicu i pokušajte ponovno."
curl -s -w ' %{http_code}\n' -H "$H" -d "{$OK}" $U
# 5. Predugo ime (101 znak) → 400
curl -s -w ' %{http_code}\n' -H "$H" -d "{\"name\":\"$(printf 'a%.0s' {1..101})\",\"email\":\"t@example.com\",\"eventType\":\"vjencanje\",\"elapsedMs\":8000}" $U
# 6. Nepoznata vrsta događaja → 400
curl -s -w ' %{http_code}\n' -H "$H" -d '{"name":"Test","email":"t@example.com","eventType":"xxx","elapsedMs":8000}' $U
# 7. Neispravan datum → 400; ispravan "2027-06-12" → prolazi (500 s lažnim ključem)
curl -s -w ' %{http_code}\n' -H "$H" -d '{"name":"Test","email":"t@example.com","eventType":"vjencanje","eventDate":"abc","elapsedMs":8000}' $U
# 8. Tijelo veće od 20 KB → 413
node -e 'console.log(JSON.stringify({name:"Test",email:"t@example.com",eventType:"vjencanje",elapsedMs:8000,message:"x".repeat(30000)}))' > big.json
curl -s -w ' %{http_code}\n' -H "$H" --data-binary @big.json $U && rm big.json
# 9. Neispravan JSON → 400
curl -s -w ' %{http_code}\n' -H "$H" -d '{nije json' $U
```
(Na Windowsu koristiti Git Bash. Python na razvojnom računalu nije instaliran – za pomoćne skripte koristiti `node`.)

Dodatno provjeriti da se nepoznati ključevi u `attribution` odbacuju: privremeni `console.log` ili provjera da email „Izvor upita“ izgleda isto kao prije.

### 5.2 U pregledniku (lokalno ili Vercel Preview)
1. **Normalan upit:** otvoriti stranicu, „Prihvati sve“, pričekati 5+ s, ispuniti i poslati → toast uspjeha; u konzoli `dataLayer.filter(e => e.event === "generate_lead")` vraća **1 objekt** (na Previewu s pravim ključem stiže i email s ispravnim „Izvor upita“).
2. **Honeypot u pregledniku:** prije slanja u konzoli `document.querySelector('[name="nadimak"]').value = "x"` → toast uspjeha se prikaže, **`generate_lead` se NE pojavi u dataLayeru**, email ne stiže.
3. **Prebrzo:** osvježiti stranicu i u konzoli unutar 3 s pokrenuti slanje (ili privremeno lokalno smanjiti `MIN_FILL_MS` nije potrebno – dovoljan je curl test 3).
4. **Landing stranica:** isto na `/dj-za-domjenak` (forma s `defaultEventType`).
5. **Pristupačnost i izgled:** Tab kroz formu – fokus **nikad** ne staje na skriveno polje; na 375 px nema horizontalnog scrolla; polje se nigdje ne vidi.
6. **Automatsko ispunjavanje:** u Chromeu s uključenim autofillom (ime, email) ispuniti formu jednim klikom → upit mora proći (skriveno polje ostaje prazno).

### 5.3 Provjere koda
- `npx tsc --noEmit` – bez grešaka
- `npm run lint` – bez grešaka
- `RESEND_API_KEY=re_dummy npm run build` – prolazi (bez ključa lokalni build pada već i bez ovih izmjena jer se Resend klijent kreira pri učitavanju modula – poznato, nije dio ovog zadatka)

### 5.4 Nakon deploya na produkciju
- Normalan upit s mobitela i računala → email stiže, `generate_lead` u dataLayeru (kao u testovima od 15.12.2026.).
- Vercel → Project → Logs: filtrirati `spam odbačen` – nakon testa s honeypotom treba se vidjeti jedan zapis.

---

## 6. Kriteriji prihvaćanja

- [ ] Stvarni posjetitelj ne vidi nikakvu promjenu (nema captche, novih polja ni kašnjenja).
- [ ] Valjan upit: email stiže kao prije (isti sadržaj i „Izvor upita“), `generate_lead` se pokreće točno jednom.
- [ ] Ispunjeno skriveno polje ili slanje brže od 3 s: HTTP 200, `discarded: true`, **bez emaila**, **bez `generate_lead`**, jedan `console.warn` bez osobnih podataka.
- [ ] Zahtjev bez `elapsedMs`: HTTP 400 s porukom „Osvježite stranicu i pokušajte ponovno.“ koja se prikaže u toastu.
- [ ] Granice: ime ≤ 100, email ≤ 254, telefon ≤ 30, poruka ≤ 5000, `eventType` samo iz popisa, `eventDate` samo `YYYY-MM-DD` ili prazno, `attribution` samo poznati ključevi, tijelo ≤ 20 KB (inače 413).
- [ ] Klijentske poruke o greškama na hrvatskom, uz polje (ime, email, telefon).
- [ ] Skriveno polje nije fokusabilno tipkovnicom, skriveno je čitačima zaslona, ne izaziva scroll na 375 px i ne ispunjava ga autofill.
- [ ] Logika privole za gclid (`lib/attribution.ts`) nepromijenjena.
- [ ] `tsc`, `lint`, `build` prolaze; `GOOGLE_ADS_PLAN.md` ažuriran.

---

## 7. Zamke

1. **`Date.now()` tijekom rendera** (SSR) → pogrešno mjerenje. Samo u `useEffect`.
2. **Naziv honeypot polja koji preglednik automatski ispunjava** → pravi upiti tiho nestaju. Zadržati `nadimak`.
3. **`display:none` / `hidden` / `type="hidden"`** → dio botova polje preskoči. Koristiti pomak izvan ekrana.
4. **Pokretanje `generate_lead` prije provjere `discarded`** → lažne konverzije ostaju. Provjera mora biti na klijentu (server ne može spriječiti dataLayer push).
5. **Tiho odbacivanje zahtjeva bez `elapsedMs`** → posjetitelji sa starom verzijom stranice gube upit bez poruke. Mora biti 400 s porukom.
6. **`MIN_FILL_MS` veći od ~3 s** → rizik za korisnike s autofillom na landing stranicama (vrsta događaja je unaprijed odabrana). Ne povećavati bez podataka.
7. **Logiranje emaila, imena ili telefona** uz spam razlog → osobni podaci u Vercel logovima. Logirati samo razlog.
8. **zod 3, ne 4:** `z.enum(…, { errorMap })`, `required_error` / `invalid_type_error`, `error.errors[0]` (postojeći kod) – ne prepisivati na zod 4 API.
9. **Ne uključivati honeypot i `elapsedMs` u email** (`buildEmailHtml`).

---

## 8. Izvan opsega (kasnije, samo ako bude potrebe)

| Mjera | Kada | Napomena |
|---|---|---|
| **Cloudflare Turnstile** (nevidljivi način) | Ako u Vercel logovima / emailovima i dalje stiže spam 2–4 tjedna nakon pokretanja kampanja | Treba site key + secret (Vercel env), provjeru tokena na serveru i jednu rečenicu u `/privatnost` (Cloudflare kao obrađivač). Bez kolačića za praćenje |
| **Rate limiting** | Ako dolazi mnogo zahtjeva s iste adrese | Ne u memoriji funkcije; koristiti **Vercel Firewall → Rate limiting pravilo** za `/api/contact` (bez koda) ili vanjsko spremište (npr. Upstash) |
| Google reCAPTCHA | Ne | Kolačići prije privole (GDPR), vidljivi koraci |
| Provjera email domene (MX) | Ne | Usporava i može odbiti stvarne adrese |

---

## 9. Pregled izmjena

| Datoteka | Izmjena |
|---|---|
| `lib/contact-guard.ts` | **nova** – `HONEYPOT_FIELD`, `MIN_FILL_MS`, `MAX_BODY_BYTES`, `EVENT_TYPES` |
| `components/features/contact.tsx` | vrijeme početka (`useEffect`), skriveno polje, `nadimak` + `elapsedMs` u tijelu, `generate_lead` samo ako nije `discarded`, granice u zod schemi |
| `app/api/contact/route.ts` | ograničenje veličine, stroži schema (enum, datum, granice, poznati ključevi atribucije), spam provjera prije Resenda, odgovor `discarded` |
| `types/index.ts` | `discarded?: boolean` u `ContactResponse` (ako se koristi) |
| `GOOGLE_ADS_PLAN.md` | stavka u listi PREOSTALO |
