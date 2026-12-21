# Google Ads – upute za unos kampanja (click-by-click)

> Napisano 21.12.2026. Slijedi odluke iz [`GOOGLE_ADS_KAMPANJE.md`](GOOGLE_ADS_KAMPANJE.md) i [`GOOGLE_ADS_PLAN.md`](GOOGLE_ADS_PLAN.md). Tekstovi ispod generirani su iz `GOOGLE_ADS_KAMPANJE.md`; ako se tamo nešto promijeni, ovdje to ažurirati.
> Nazivi izbornika u Google Adsu mogu se malo razlikovati od onih ovdje (Google često mijenja sučelje). Ako nešto ne nalaziš, pošalji screenshot.

**Plan:** unos **30.–31.12.2026.**, kampanje startaju **4.1.2027.** Tri kampanje, ukupno **5 €/dan (≈ 150 €/mj)**:

- **02 Vjenčanja** – 3 €/dan, maks. CPC 1,50 €, 2 ad grupe
- **04 Djevojačke i momačke** – 1,5 €/dan, maks. CPC 1,00 €, 1 ad grupa
- **05 Brand** – 0,5 €/dan, maks. CPC 0,50 €, 1 ad grupa

**Redoslijed:** 1) popis negativnih riječi, 2) kampanja 02, 3) kampanja 04, 4) kampanja 05, 5) assets na razini računa, 6) QA, 7) provjera da su kampanje „Zakazano“.

> ⚠️ Prije početka: otvori Ads u **običnom** prozoru Chromea (ne u anonimnom). Za svaku kampanju upiši budžet i cijenu **točno** kako piše; budžet možeš kasnije mijenjati (vidi kraj).

---

## 1. Popis negativnih ključnih riječi (račun)

1. **Alati** (ikona ključa, lijevo) → **Biblioteka za dijeljenje** → **Popisi negativnih ključnih riječi**.
2. Plavi **+** → **Novi popis negativnih ključnih riječi**.
3. **Naziv:** `Opće negativne`.
4. Zalijepi svih riječi (jedna po retku):

```
posao
poslovi
zaposlenje
plaća
placa
oglas za posao
tečaj
tecaj
škola
skola
kako postati
naučiti
naučiti miksati
učiti
tutorial
oprema
mikseta
kontroler
pioneer
gramofon
slušalice
zvučnici
prodaja
prodajem
rabljeno
njuškalo
besplatno
besplatni
free
download
mp3
remix
playlist
pjesme
lista pjesama
tekst pjesme
akordi
spotify
youtube
aplikacija
app
festival
ulaznice
karte
koncert
klub večeras
noćni život
izlasci
wikipedia
```

5. **Spremi**.
6. Označi popis → **Primijeni na kampanje** (ili to napravi na kraju, kad kampanje postoje: popis → **Primijeni na kampanje** → označi 02, 04, 05).

---

## 2. Kampanja 02 – Vjenčanja

### Koraci za kampanju 02 – Vjenčanja

1. **Kampanje** (lijevo) → **Sve kampanje** → plavi gumb **+** → **Nova kampanja**.
2. **Cilj:** odaberi **Potencijalni klijenti** (*Leads*). Ako ponudi „Izradi kampanju bez cilja“, ne koristi to.
3. **Vrsta kampanje:** **Pretraživačka mreža** (*Search*).
4. **Kako želite postići cilj / Konverzije:** označi **Posjeti web-lokaciji** i u polje upiši `https://djdomza-eventi.hr`. Zatim, ako ponudi popis konverzija, ostavi označene ciljeve računa: *Upit – kontakt forma*, *Klik na telefon*, *Klik na WhatsApp*. **Klik na Email** je sekundarna i ne mora biti označena.
5. **Naziv kampanje:** `Vjenčanja`.
6. **Mreže:** **odznači** „Uključi Google partnere za pretraživanje“ i „Uključi Google Display mrežu“. Ostaje samo Google pretraživanje.
7. **Lokacije:**
   - Odaberi **Unos druge lokacije**.
   - Dodaj: **Grad Zagreb**, **Zagrebačka županija**, **Karlovac**.
   - **Opcije lokacije** (kliknuti „Opcije lokacije“ pri dnu) → **Prisutnost: osobe na uključenim lokacijama ili koje se ondje redovito nalaze**. NE „Prisutnost ili interes“.
8. **Jezici:** dodaj **hrvatski** i **engleski**.
9. **Licitiranje:**
   - Na pitanje „Što želite da se fokusira?“ odaberi **Klikovi**.
   - Označi **Postavi maksimalnu CPC ponudu** i upiši **1,50 €**.
10. **Proračun:** **Prosječni dnevni proračun = 3,00 €**.
11. **Dodatne postavke** (proširi):
    - **Datum početka i završetka:** početak **4.1.2027.**, bez završnog datuma.
    - **AI Max za kampanje na pretraživačkoj mreži:** **isključi**.
    - **Automatski generirani resursi / Proširenje završnog URL-a:** **isključi** (da Google ne piše vlastite tvrdnje).
12. **Dalje**, pa se pojavi izrada ad grupa (ispod).

### Ad grupe i oglasi (kampanja 02)

Kad te Ads pita za ad grupu, ispuni redom.

#### Ad grupa 1: DJ za vjenčanje
- **Naziv ad grupe:** DJ za vjenčanje
- **Ključne riječi** (zalijepi sve odjednom; navodnici i uglate zagrade moraju ostati, to su vrste podudaranja):

```
"dj za vjenčanje"
"dj za vjencanje"
"dj vjenčanje zagreb"
"dj za vjenčanje cijena"
"glazba za vjenčanje dj"
[dj za vjenčanje zagreb]
[dj za vjencanje zagreb]
```
- **Oglas (responzivni oglas na pretraživačkoj mreži):**
  - **Završni URL:** `https://djdomza-eventi.hr/dj-za-vjencanje`
  - **Putanja za prikaz** (dva polja iza domene): `vjencanje` i `zagreb` (samo za izgled oglasa, nije stvarni URL)
  - **Naslovi** (15), zalijepi jedan po jedan u polja Naslov 1, 2, 3, …:

```
DJ za vjenčanje Zagreb
DJ za vjenčanje i svadbu
DJ Domza – vjenčanja
Glazba od prvog plesa
Glazba prema vašim željama
Vođenje programa večeri
Koordinacija s fotografom
Pun podij do kraja večeri
Ponuda unutar 24 sata
8+ godina iskustva
50+ odrađenih evenata
Profesionalni razglas
Provjerite slobodan termin
Zagreb i okolica
Last minute? Javite se
```

  - **Opisi** (4), u polja Opis 1, 2, …:

```
Od prvog plesa do zadnje pjesme – atmosfera koju će gosti pamtiti. Zatražite ponudu.
Personalizirani glazbeni koncept, vođenje programa i profesionalni razglas za vaš dan.
8+ godina iskustva i 50+ evenata. Pogledajte recenzije i provjerite slobodan termin.
Koordinacija s fotografom i ostalim izvođačima. Ponuda unutar 24 sata, bez obveze.
```
  - Naslove **ne pinaj** (ostavi sve slobodne). Ako Ads pokaže „Jakost oglasa“, dovoljno je barem „Dobra“
  - Ako ponudi **„Automatski generirani resursi“ / „Proširenje završnog URL-a“** → isključi

**Prije nego što klikneš Dalje:** dodaj **još jednu ad grupu** (gumb „Dodaj ad grupu“) i ispuni je.

#### Ad grupa 2: DJ za svadbu
- **Naziv ad grupe:** DJ za svadbu
- **Ključne riječi** (zalijepi sve odjednom; navodnici i uglate zagrade moraju ostati, to su vrste podudaranja):

```
"dj za svadbu"
"svadbeni dj"
"dj svadba"
[dj svadba]
[dj za svadbu zagreb]
```
- **Oglas (responzivni oglas na pretraživačkoj mreži):**
  - **Završni URL:** `https://djdomza-eventi.hr/dj-za-vjencanje`
  - **Putanja za prikaz** (dva polja iza domene): `svadba` i `zagreb` (samo za izgled oglasa, nije stvarni URL)
  - **Naslovi** (15), zalijepi jedan po jedan u polja Naslov 1, 2, 3, …:

```
DJ za svadbu u Zagrebu
DJ za vjenčanje i svadbu
DJ Domza – vjenčanja
Glazba od prvog plesa
Glazba prema vašim željama
Vođenje programa večeri
Koordinacija s fotografom
Pun podij do kraja večeri
Ponuda unutar 24 sata
8+ godina iskustva
50+ odrađenih evenata
Profesionalni razglas
Provjerite slobodan termin
Zagreb i okolica
Last minute? Javite se
```

  - **Opisi** (4), u polja Opis 1, 2, …:

```
Od prvog plesa do zadnje pjesme – atmosfera koju će gosti pamtiti. Zatražite ponudu.
Personalizirani glazbeni koncept, vođenje programa i profesionalni razglas za vaš dan.
8+ godina iskustva i 50+ evenata. Pogledajte recenzije i provjerite slobodan termin.
Koordinacija s fotografom i ostalim izvođačima. Ponuda unutar 24 sata, bez obveze.
```
  - Naslove **ne pinaj** (ostavi sve slobodne). Ako Ads pokaže „Jakost oglasa“, dovoljno je barem „Dobra“
  - Ako ponudi **„Automatski generirani resursi“ / „Proširenje završnog URL-a“** → isključi

### Negativne ključne riječi kampanje 02
Na razini **kampanje** (ne ad grupe), da se kampanje međusobno ne preklapaju:
1. Otvori kampanju → **Ključne riječi** → **Negativne ključne riječi** → **+** → **Negativne ključne riječi za kampanju** (ne „za ad grupu“).
2. Zalijepi:

```
domjenak
domjenka
firma
firmu
tvrtka
team building
rođendan
rodjendan
rodendan
```

3. **Spremi**.

### Završetak
1. **Pregled** → provjeri proračun (3 €), datum početka (4.1.2027.), lokacije, jezike.
2. **Objavi kampanju** (*Publish*). Status će biti **Zakazano** do 4.1.2027.

---

## 3. Kampanja 04 – Djevojačke i momačke

### Koraci za kampanju 04 – Djevojačke i momačke

1. **Kampanje** (lijevo) → **Sve kampanje** → plavi gumb **+** → **Nova kampanja**.
2. **Cilj:** odaberi **Potencijalni klijenti** (*Leads*). Ako ponudi „Izradi kampanju bez cilja“, ne koristi to.
3. **Vrsta kampanje:** **Pretraživačka mreža** (*Search*).
4. **Kako želite postići cilj / Konverzije:** označi **Posjeti web-lokaciji** i u polje upiši `https://djdomza-eventi.hr`. Zatim, ako ponudi popis konverzija, ostavi označene ciljeve računa: *Upit – kontakt forma*, *Klik na telefon*, *Klik na WhatsApp*. **Klik na Email** je sekundarna i ne mora biti označena.
5. **Naziv kampanje:** `Djevojačke i momačke`.
6. **Mreže:** **odznači** „Uključi Google partnere za pretraživanje“ i „Uključi Google Display mrežu“. Ostaje samo Google pretraživanje.
7. **Lokacije:**
   - Odaberi **Unos druge lokacije**.
   - Dodaj: **Grad Zagreb**, **Zagrebačka županija**, **Karlovac**.
   - **Opcije lokacije** (kliknuti „Opcije lokacije“ pri dnu) → **Prisutnost: osobe na uključenim lokacijama ili koje se ondje redovito nalaze**. NE „Prisutnost ili interes“.
8. **Jezici:** dodaj **hrvatski** i **engleski**.
9. **Licitiranje:**
   - Na pitanje „Što želite da se fokusira?“ odaberi **Klikovi**.
   - Označi **Postavi maksimalnu CPC ponudu** i upiši **1,00 €**.
10. **Proračun:** **Prosječni dnevni proračun = 1,50 €**.
11. **Dodatne postavke** (proširi):
    - **Datum početka i završetka:** početak **4.1.2027.**, bez završnog datuma.
    - **AI Max za kampanje na pretraživačkoj mreži:** **isključi**.
    - **Automatski generirani resursi / Proširenje završnog URL-a:** **isključi** (da Google ne piše vlastite tvrdnje).
12. **Dalje**, pa se pojavi izrada ad grupa (ispod).

### Ad grupa i oglas (kampanja 04)

#### Ad grupa 1: Djevojačka i momačka
- **Naziv ad grupe:** Djevojačka i momačka
- **Ključne riječi** (zalijepi sve odjednom; navodnici i uglate zagrade moraju ostati, to su vrste podudaranja):

```
"dj za djevojačku"
"dj za djevojacku"
"dj za momačku"
"dj za momacku"
"dj djevojačka večer"
"dj za djevojačku večer"
"dj za momačku večer"
```
- **Oglas (responzivni oglas na pretraživačkoj mreži):**
  - **Završni URL:** `https://djdomza-eventi.hr/dj-za-djevojacku-i-momacku`
  - **Putanja za prikaz** (dva polja iza domene): `djevojacka` i `momacka` (samo za izgled oglasa, nije stvarni URL)
  - **Naslovi** (13), zalijepi jedan po jedan u polja Naslov 1, 2, 3, …:

```
DJ za djevojačku večer
DJ za momačku večer
Djevojačka i momačka – DJ
DJ Domza – party večeri
Najveći hitovi i klasici
Podij gori do jutra
Mikrofon za pjevanje
Pjesme po vašim željama
Ponuda unutar 24 sata
8+ godina iskustva
50+ odrađenih evenata
Profesionalni razglas
Zagreb i okolica
```

  - **Opisi** (4), u polja Opis 1, 2, …:

```
Zadnji „dan slobode“ zaslužuje večer za pamćenje. Najveći hitovi, klasici i party bangeri.
Vi ludujete bez kočnica, a ja se brinem da podij gori do jutra. Zatražite ponudu.
Mikrofon za pjevanje i pjesme po vašim željama. Ponuda unutar 24 sata, bez obveze.
Profesionalni razglas i 8+ godina iskustva. Provjerite slobodan termin još danas.
```
  - Naslove **ne pinaj** (ostavi sve slobodne). Ako Ads pokaže „Jakost oglasa“, dovoljno je barem „Dobra“
  - Ako ponudi **„Automatski generirani resursi“ / „Proširenje završnog URL-a“** → isključi

### Negativne ključne riječi kampanje 04
Isto kao kod 02 (razina kampanje):

```
domjenak
rođendan
rodjendan
```

### Završetak
Pregled → **Objavi kampanju** (Zakazano do 4.1.2027.).

---

## 4. Kampanja 05 – Brand

### Koraci za kampanju 05 – Brand

1. **Kampanje** (lijevo) → **Sve kampanje** → plavi gumb **+** → **Nova kampanja**.
2. **Cilj:** odaberi **Potencijalni klijenti** (*Leads*). Ako ponudi „Izradi kampanju bez cilja“, ne koristi to.
3. **Vrsta kampanje:** **Pretraživačka mreža** (*Search*).
4. **Kako želite postići cilj / Konverzije:** označi **Posjeti web-lokaciji** i u polje upiši `https://djdomza-eventi.hr`. Zatim, ako ponudi popis konverzija, ostavi označene ciljeve računa: *Upit – kontakt forma*, *Klik na telefon*, *Klik na WhatsApp*. **Klik na Email** je sekundarna i ne mora biti označena.
5. **Naziv kampanje:** `Brand`.
6. **Mreže:** **odznači** „Uključi Google partnere za pretraživanje“ i „Uključi Google Display mrežu“. Ostaje samo Google pretraživanje.
7. **Lokacije:**
   - Odaberi **Unos druge lokacije**.
   - Dodaj: **Grad Zagreb**, **Zagrebačka županija**, **Karlovac**.
   - **Opcije lokacije** (kliknuti „Opcije lokacije“ pri dnu) → **Prisutnost: osobe na uključenim lokacijama ili koje se ondje redovito nalaze**. NE „Prisutnost ili interes“.
8. **Jezici:** dodaj **hrvatski** i **engleski**.
9. **Licitiranje:**
   - Na pitanje „Što želite da se fokusira?“ odaberi **Klikovi**.
   - Označi **Postavi maksimalnu CPC ponudu** i upiši **0,50 €**.
10. **Proračun:** **Prosječni dnevni proračun = 0,50 €**.
11. **Dodatne postavke** (proširi):
    - **Datum početka i završetka:** početak **4.1.2027.**, bez završnog datuma.
    - **AI Max za kampanje na pretraživačkoj mreži:** **isključi**.
    - **Automatski generirani resursi / Proširenje završnog URL-a:** **isključi** (da Google ne piše vlastite tvrdnje).
12. **Dalje**, pa se pojavi izrada ad grupa (ispod).

### Ad grupa i oglas (kampanja 05)

#### Ad grupa 1: DJ Domza
- **Naziv ad grupe:** DJ Domza
- **Ključne riječi** (zalijepi sve odjednom; navodnici i uglate zagrade moraju ostati, to su vrste podudaranja):

```
[dj domza]
"domza dj"
"dj domza eventi"
[djdomza]
"dj domza zagreb"
```
- **Oglas (responzivni oglas na pretraživačkoj mreži):**
  - **Završni URL:** `https://djdomza-eventi.hr/`
  - **Putanja za prikaz** (dva polja iza domene): `dj-domza` (samo za izgled oglasa, nije stvarni URL)
  - **Naslovi** (12), zalijepi jedan po jedan u polja Naslov 1, 2, 3, …:

```
DJ Domza – službena stranica
DJ Domza – DJ za evente
Vjenčanja, domjenci, rođendani
Djevojačke i momačke večeri
Ponuda unutar 24 sata
8+ godina iskustva
50+ odrađenih evenata
Pogledajte recenzije
Provjerite slobodan termin
Pioneer DJ oprema
Profesionalni razglas
Zagreb i okolica
```

  - **Opisi** (4), u polja Opis 1, 2, …:

```
DJ Domza – glazba za vjenčanja, domjenke, rođendane te djevojačke i momačke večeri.
Više od 8 godina iskustva i 50+ evenata. Pošaljite upit i dobijte ponudu unutar 24 sata.
Pioneer DJ oprema, profesionalni razglas i glazba prilagođena vašem događaju.
Nazovite, pošaljite poruku na WhatsApp ili ispunite formu. Ponuda je bez obveze.
```
  - Naslove **ne pinaj** (ostavi sve slobodne). Ako Ads pokaže „Jakost oglasa“, dovoljno je barem „Dobra“
  - Ako ponudi **„Automatski generirani resursi“ / „Proširenje završnog URL-a“** → isključi

> Kampanja 05 nema posebnih negativnih riječi osim općeg popisa. Početak 4.1.2027., bez završnog datuma.

### Završetak
Pregled → **Objavi kampanju**.

---

## 5. Assets (resursi) na razini računa

Putanja: **Oglasi i resursi** (u lijevom izborniku) → **Resursi** → **+** → odaberi vrstu. Gdje pita „Dodaj na razini“, odaberi **račun** (ne kampanju).

### 5.1 Sitelinkovi (6)
**+ → Sitelink → razina računa.** Za svaki unesi tekst, URL i dva opisa:

1. **DJ za vjenčanje** – `https://djdomza-eventi.hr/dj-za-vjencanje`
   - Opis 1: Od prvog plesa do kraja večeri
   - Opis 2: Glazba prema vašim željama
2. **DJ za domjenak** – `https://djdomza-eventi.hr/dj-za-domjenak`
   - Opis 1: Božićni i poslovni domjenci
   - Opis 2: Glazba po protokolu tvrtke
3. **DJ za rođendan** – `https://djdomza-eventi.hr/dj-za-rodendan`
   - Opis 1: 18., 30., 40., 50. i jubileji
   - Opis 2: Od klasika do novih hitova
4. **Djevojačka i momačka** – `https://djdomza-eventi.hr/dj-za-djevojacku-i-momacku`
   - Opis 1: Najveći hitovi i klasici
   - Opis 2: Mikrofon za pjevanje
5. **Zatražite ponudu** – `https://djdomza-eventi.hr/#kontakt`
   - Opis 1: Odgovor unutar 24 sata
   - Opis 2: Ponuda je bez obveze
6. **Galerija nastupa** – `https://djdomza-eventi.hr/#galerija`
   - Opis 1: Fotografije s nastupa
   - Opis 2: Pioneer DJ oprema i razglas

> Ako Google odbije sitelinkove s `#` (Zatražite ponudu, Galerija nastupa) kao preslične, ostavi samo prva 4.

### 5.2 Callouti (isticanja)
**+ → Callout → razina računa.** Dodaj svaku stavku zasebno:

```
Ponuda unutar 24 sata
8+ godina iskustva
50+ odrađenih evenata
Pioneer DJ oprema
Profesionalni razglas
Autorska prava (ZAMP)
Ponuda bez obveze
Glazba po vašim željama
Bez skrivenih troškova
Mikrofon za govore
```

### 5.3 Strukturirani isječak
**+ → Strukturirani isječak.** Zaglavlje: **Usluge**. Vrijednosti: `Vjenčanja`, `Domjenci`, `Rođendani`, `Djevojačke večeri`, `Momačke večeri`, `Team building`.

### 5.4 Poziv
**+ → Poziv.** Država: **Hrvatska (+385)**, broj: `99 424 2425`. **Raspored poziva:** ponedjeljak–nedjelja **7:00–22:00**. Uključi **izvješćivanje o pozivima** ako je ponuđeno.

### 5.5 Slike i logo (iz mape `ads-assets/`)
- **+ → Slika** → upload sa računala (`C:\Users\GoranRoso\Desktop\DJ-Domzy\ads-assets\`):
  - `nastup-1x1.jpg`, `mikrofon-1x1.jpg`, `pioneer-1x1.jpg`
  - `nastup-1.91x1.jpg`, `mikrofon-1.91x1.jpg`, `pioneer-1.91x1.jpg`
- **+ → Logotip** → upload `logo-1x1.png` i `logo-4x1.png`.
- **Naziv tvrtke:** `DJ Domza`.
- (Ads može tražiti potvrdu prava na slike; dopuštenje klijenta je dano usmeno.)

### 5.6 Lokacija
Već povezano preko Google Business Profila; ništa se ne radi.

---

## 6. QA prije kraja (15 min)

Za svaku kampanju provjeri (otvori kampanju → **Postavke** i **Oglasi**):
- [ ] Mreže: samo pretraživanje (bez Search Partnersa i Displaya)
- [ ] Lokacija: Zagreb + Zagrebačka + Karlovac, opcija **Prisutnost**
- [ ] Jezici: hrvatski + engleski
- [ ] Licitiranje: Maksimiziraj klikove + maks. CPC (1,50 / 1,00 / 0,50 €)
- [ ] Proračun: 3 / 1,5 / 0,5 € dnevno; **ukupno 5 €**
- [ ] Datum početka **4.1.2027.**
- [ ] AI Max i automatski generirani resursi **isključeni**
- [ ] „Opće negativne“ primijenjene na sve tri kampanje; negativne riječi kampanje na 02 i 04
- [ ] Svi Final URL-ovi otvaraju ispravnu stranicu (klikni ih: `/dj-za-vjencanje`, `/dj-za-djevojacku-i-momacku`, `/`)
- [ ] Status oglasa: **Zakazano** ili „U pregledu“; kad prođe pregled, **Odobreno** (može i „Odobreno (ograničeno)“, to je OK)
- [ ] **Alati → Pregled i dijagnostika oglasa:** upiši „dj za vjenčanje“, lokacija Zagreb, jezik hrvatski; vidi se tvoj oglas

---

## 7. Nakon unosa

- **4.1.2027.:** kampanje kreću same (status Omogućeno). Javi klijentu.
- **5.1.2027.:** provjeri da su oglasi i resursi **Odobreni**; za odbijene klikni razlog i ispravi.
- **Dani 1–7:** Ključne riječi → **Pojmovi za pretraživanje** → nebitne upite dodaj u negativne; provjeri potrošnju i CPC.
- **Budžet:** mijenjaš u popisu kampanja (olovka uz stupac *Proračun*). Ne mijenjaj više od ±20 % tjedno. Ukupno ne prelaziti 5 €/dan bez klijentove potvrde.
