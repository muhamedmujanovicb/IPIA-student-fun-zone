# IPI Student Fun Zone

Projekat 1 iz predmeta **Web programiranje**.
## Setup

1. Preuzeti projekat:
   
   ```
   git clone https://github.com/muhamedmujanovicb/IPIA-student-fun-zone.git
   ```
   
   ili na GitHubu: **Code -> Download ZIP**, pa raspakovati.
   
1. Otvoriti `index.html` u pregledniku.

Napomene:
- Sve stranice i sve funkcije (uključujući export u PNG i PDF) rade direktno s diska (`file://`).
- Biblioteke za izvoz su spremljene u projektu (`js/lib/`) pa export radi i bez interneta.
- Font Poppins se učitava s Google Fonts. Bez interneta stranica automatski koristi Arial.

---

## Struktura projekta

```
IPIA-student-fun-zone/
├── index.html            O kursevima
├── popis.html            Popis kurseva
├── raspored.html         Raspored kurseva
├── StudentFunZone.html   Student Fun Zone
├── kontakt.html          Kontakt + kontakt forma
├── bingo.html            Bingo
├── kviz.html             Kviz
├── kanban.html           Kanban ploča
├── visionboard.html      Vision Board
├── whiteboard.html       Whiteboard
├── akvarijum.html        Akvarijum
├── favicon.ico
├── css/
│   ├── izgled.css        zajednički stil cijele stranice
│   ├── bingo.css, kviz.css, kanban.css, visionboard.css, whiteboard.css, akvarijum.css
├── js/
│   ├── zajednicko.js     zajedničko za export PDF i mail
│   ├── kontakt.js        kontakt forma
│   ├── kanban.js, visionboard.js, whiteboard.js, akvarijum.js
│   └── lib/              html2canvas i html2pdf 
└── slike/                logo, slike stranice, kursor za Whiteboard
```

---

## Funkcije

### Stranica IPI Akademija
- **Vlastiti izgled:** paleta, font Poppins, sadržaj u bijeloj kartici sa zaobljenim uglovima i sjenom.
- **CSS varijable:** sve boje, font, širina i zaobljenja definisani su jednom u `:root` u `izgled.css` i koriste se na svim stranicama.
- **Kontakt forma:** ime i prezime, e-mail, telefon, tema, kurs, poruka i saglasnost. Obavezna polja provjerava preglednik (HTML validation). Nakon slanja otvara se e-mail program s pripremljenom porukom.

### Student Fun Zone

### Akvarijum
- **6 vrsta riba:** Nemo, Dory, Pufferfish, Shark, Squid, Crab.
- **5 biljaka i dekoracija:** Plant, Small Plant, Sea Shell, Anchor, Castle i pijesak na dnu.
- **Drag and drop:** svaki element se može prevući mišem ili prstom i ne može izaći iz akvarijuma.
- **Brisanje:** dugme ✖ koje se pojavi kad se pređe mišem preko elementa.
- **Boja vode:** paleta boje mijenja boju vode u realnom vremenu.

**Bonus funkcije:**
- **Animacija plivanja:** ribe plivaju lijevo-desno i okreću se. Animacija se pauzira dok se riba prevlači.
- **Čuvanje u localStorage:** akvarijum i boja vode ostaju sačuvani nakon osvježavanja ili zatvaranja stranice.
- **Vlastita funkcija Iznenadi me!:** jednim klikom dodaje 10 nasumičnih riba i dekoracija.

---

## Način korištenja

- **Navigacija:** meni na vrhu. Preći mišem preko "Student Fun Zone" za podmeni sa šest stranica.
- **Kontakt:** popuniti formu i kliknuti "Pošalji poruku".
- **Kanban:** "Dodaj zadatak" -> upisati tekst -> "Dodaj". Zadatke prevući mišem u drugu kolonu.
- **Vision Board:** "+ Post It", "+ Slika", "+ Citat" dodaju elemente. Prevući ih mišem, 📌 ih briše, "Spremi" pamti ploču.
- **Whiteboard:** crtati mišem po ploči. Boja i debljina se biraju u alatnoj traci, "Briši" uključuje gumicu.
- **Akvarijum:** kliknuti ikonu ribe ili dekoracije u paleti da se doda u akvarijum. Elemente prevući mišem, ✖ ih briše. Boja vode se bira u alatnoj traci.
- **Snimi kao PNG / PDF:** preuzima sliku ili PDF ploče.
- **Pošalji mailom:** upisati e-mail primaoca u pop-up i kliknuti "Pošalji".

---

## Izvori resursa

### Biblioteke
- **html2pdf.js 0.10.1**: https://github.com/eKoopmans/html2pdf.js, preuzeto sa https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js
- **html2canvas 1.4.1**: https://html2canvas.hertzen.com, preuzeto sa https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js
- **Poppins** font: Google Fonts, https://fonts.google.com/specimen/Poppins

### Slike i ikone
- **Ribe i dekoracije u Akvarijumu** su Unicode emoji.
- **Tekstura pluta i slike na Vision Boardu** su nacrtane u kodu pomoću `<canvas>`.
- **Logo IPI, slike stranice i kursor za Whiteboard** preuzeti su iz materijala sa vježbi.

### Polazni kod (vježbe)
- Stranica IPI Akademija: Auditorne vježbe 3.
- Bingo i Kviz: Auditorne vježbe 6.
- Kanban ploča, Vision Board i Whiteboard: Laboratorijske vježbe 7.

### Reference
- W3Schools, CSS Animations
  https://www.w3schools.com/css/css3_animations.asp
- W3Schools,How To Flip an Image
  https://www.w3schools.com/howto/howto_css_flip_image.asp
- @keyframes
  https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes
- JSON i localStorage 
  https://www.w3schools.com/jsref/jsref_obj_json.asp 
  https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
