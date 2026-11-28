---
name: Habla Smart
description: Sito di una piccola web agency che sembra uno studio di ingegneria seria. Blu notte, grigi freddi, un solo accento ciano.
colors:
  ink: "#0a1424"
  ink-raised: "#0f1d33"
  ink-hover: "#16294a"
  on-dark: "#e8eef7"
  on-dark-muted: "#a9b8ce"
  cyan: "#4cc9e8"
  cyan-hover: "#7bdbf2"
  teal: "#0a6f8a"
  teal-hover: "#085a71"
  paper: "#f3f6fa"
  white: "#ffffff"
  text-muted: "#475569"
  text-faint: "#64748b"
  rule-light: "#d8e0ea"
  field-border: "#b6c2d2"
typography:
  display:
    fontFamily: "Sora, Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 4.9vw, 4.1rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Sora, Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.4vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Sora, Manrope, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  lead:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "2rem"
  lg: "3rem"
  section: "clamp(4rem, 8vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "48px"
    padding: "0 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.cyan-hover}"
  button-primary-on-light:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    height: "48px"
  button-primary-on-light-hover:
    backgroundColor: "{colors.ink-hover}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.sm}"
    height: "48px"
  browser-frame:
    backgroundColor: "{colors.ink-raised}"
    rounded: "{rounded.md}"
  plan-card-featured:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    padding: "2.25rem 2rem"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "50px"
    padding: "0.8rem 1rem"
---

# Design System: Habla Smart

## Overview

**Creative North Star: "The Engineering Firm's Front Desk"**

Una piccola agenzia che si presenta come uno studio di ingegneria seria, perche' un dentista deve fidarsi a consegnarle il proprio sito. La superficie e' blu notte con pannelli navy rialzati, testo grigio freddo, un unico accento ciano calmo. Servizi e prezzi sono righe filettate e tabelle, mai card con icone. Le immagini sono screenshot veri di siti cliente dentro sottili cornici da browser. La voce dei testi resta diretta e da commerciante; la grafica resta sobria.

Il sistema alterna fasce scure (ink, ink-raised) e fasce chiare (paper, white) lungo la pagina. Il ritmo e' dato da filetti sottili, non da ombre o decorazioni. Angoli a 6px sui controlli, 8px sui contenitori. Nessun bagliore, nessun gradiente, nessun testo sfumato.

**Key Characteristics:**
- Fondo blu notte con pannelli navy rialzati, alternato a fasce carta fredda.
- Un solo accento: ciano su scuro, teal profondo su chiaro.
- Righe e filetti al posto di card e icone.
- Screenshot reali in cornici browser sottili come unica immagine.
- Sora per titoli, Manrope per il testo, entrambi self-hosted e variabili.
- Movimento minimo: una sola entrata dell'hero, rispetta reduced-motion.

## Colors

Un blu notte quasi nero, grigi azzurrati freddi, un ciano elettrico usato con parsimonia.

### Primary
- **Cyan Signal** (#4cc9e8): accento su sfondo scuro. Bottone primario, parole chiave nel titolo hero, numeri dei passi, spunte del piano in evidenza, anello di focus, sottolineatura dei link, barretta sotto il logo. Hover: **Cyan Lift** (#7bdbf2).
- **Deep Teal** (#0a6f8a): lo stesso ruolo su fondo chiaro (contrasto circa 5:1). Spunte, link in prosa, "+" delle FAQ, bordo focus dei campi, focus ring nelle sezioni chiare. Hover: **Teal Pressed** (#085a71).

### Neutral
- **Night Ink** (#0a1424): terreno scuro di hero, header, footer, sezioni dark; anche testo su chiaro e riempimento del bottone primario su chiaro.
- **Raised Navy** (#0f1d33): pannelli rialzati, striscia clienti, sezioni dark2, corpo delle cornici browser.
- **Navy Hover** (#16294a): stato hover del bottone scuro su chiaro.
- **Frost Text** (#e8eef7): testo principale su scuro.
- **Cool Grey on Dark** (#a9b8ce): testo secondario su scuro, paragrafi nelle sezioni dark.
- **Cold Paper** (#f3f6fa): fascia chiara alternata.
- **White** (#ffffff): fascia bianca, campi, contenitore dei piani.
- **Slate Text** (#475569): testo secondario su chiaro. **Slate Faint** (#64748b): meta, date, etichette di barre.
- **Hairline Light** (#d8e0ea): filetti su chiaro. Su scuro il filetto e' rgba(160,185,222,.18).
- **Field Border** (#b6c2d2): bordo dei campi form.

### Named Rules
**The One Signal Rule.** Il ciano e' l'unico colore accentato. Su scuro e' Cyan Signal, su chiaro e' Deep Teal; mai i due nella stessa fascia come colori concorrenti.
**The Contrast Pair Rule.** Il bottone primario inverte con la fascia: ciano su scuro, ink su chiaro. Il piano in evidenza resta scuro con bottone ciano anche dentro una sezione chiara.

## Typography

**Display Font:** Sora (con Manrope, system-ui)
**Body Font:** Manrope (con system-ui, Segoe UI, Arial)

**Character:** Sora geometrica e compatta, con tracking stretto, da' ai titoli un tono tecnico e deciso. Manrope, neutra e leggibile, porta il testo senza emozioni inutili.

### Hierarchy
- **Display** (700, clamp(2.4rem, 4.9vw, 4.1rem), 1.04, -0.035em): solo l'H1 dell'hero; fuori dall'hero l'H1 scende a clamp(2.5rem, 5.6vw, 4.5rem) o, nelle pagine interne, clamp(2.1rem, 4.6vw, 3.5rem) con max 22ch.
- **Headline** (700, clamp(1.75rem, 3.4vw, 2.6rem), 1.12, -0.028em): titoli di sezione, con text-wrap: balance.
- **Title** (600, 1.2rem, 1.3): titoli di riga servizio, passi, voci. Nei lavori sale a 1.5rem.
- **Body** (400, 1rem, 1.7): testo corrente. Lead 1.15rem/1.65, max 62ch. Prosa del blog 1.1rem/1.75, max 70ch.
- **Label** (700, 0.95rem, 0.01em): bottoni. Le intestazioni del footer sono l'unico uso maiuscolo con tracking (0.8rem, 0.1em).

### Named Rules
**The Tight Display Rule.** Sora sopra 1.75rem ha sempre tracking negativo (da -0.02em a -0.035em); Manrope non ha mai tracking negativo.
**The Price Is Display Rule.** I prezzi sono in Sora 700 (1.25rem nelle righe, 2.6rem nei piani), mai in Manrope.

## Layout

Contenitore centrato, max 1180px. Header sticky alto 72px, scroll-padding 88px. Sezioni con padding verticale clamp(4rem, 8vw, 7rem). Le intestazioni di sezione stanno in un blocco largo 46rem. Griglie a due colonne asimmetriche (1.2fr/1fr hero, 1fr/1.25fr per le liste, 1.25fr/1fr per i lavori) con gap clamp(2rem, 5vw, 5rem); i lavori alternano il lato dell'immagine. Le righe servizio sono tre colonne (nome, descrizione, prezzo) sotto filetti; i piani sono tre colonne unite in un unico contenitore filettato; i passi sono quattro colonne. Ritmo verticale a filetti da 1px, non a spazio vuoto.

Sotto 960px tutte le griglie vanno a colonna singola, la nav diventa menu a tendina, i passi a due colonne. Sotto 560px i passi vanno a una colonna e i bottoni di azione a tutta larghezza.

## Elevation & Depth

Sistema piatto per tonalita'. La profondita' viene dall'alternanza ink / ink-raised / paper e dai filetti, non dalle ombre. L'unica ombra e' sulle cornici browser: su scuro `0 18px 40px -12px rgba(0,0,0,.55)`, su chiaro `0 14px 30px -14px rgba(10,20,36,.28)`. Nessuna ombra su bottoni, card o piani. Il focus dei campi usa un anello `0 0 0 3px rgba(10,111,138,.2)`.

### Named Rules
**The Frame-Only Shadow Rule.** Solo le cornici browser proiettano un'ombra; ogni altro contenitore e' piatto con bordo da 1px.

## Shapes

Angoli quasi retti: 6px su bottoni, campi, voci di menu; 8px su cornici browser, piani, box laterali; 10px riservato ai token legacy. Nessuna pillola, nessun cerchio salvo i tre puntini della barra browser. Bordi da 1px (1.5px sui bottoni). Le spunte sono disegnate con bordi CSS, non con glifi.

## Components

### Buttons
- **Shape:** 6px, altezza minima 48px (lg 54px, sm 40px), testo Manrope 700.
- **Primary:** su scuro riempimento Cyan Signal con testo Night Ink; su chiaro riempimento Night Ink con testo bianco. Hover schiarisce il riempimento (cyan-hover o ink-hover).
- **Line (secondario):** trasparente, bordo 1.5px semitrasparente; hover porta bordo e testo al ciano (al teal su chiaro).
- **Transizione:** 200ms, cubic-bezier(.22,1,.36,1), solo colore e bordo.
- **Link in linea:** peso 700, sottolineato da 2px in ciano (teal su chiaro).

### Righe servizio
Tre colonne sotto filetto: titolo Sora con riga "per chi", descrizione con link, prezzo Sora a destra. Niente icone, niente card.

### Cornice browser
Barra sottile con tre puntini da 8px e l'host del sito, immagine a 1440x900 allineata in alto. Nell'hero due cornici si sovrappongono (86% e 74% di larghezza). E' l'unico elemento visivo.

### Piani prezzi
Tre colonne in un unico contenitore bianco da 8px con filetti; il piano centrale e' invertito su Night Ink con spunte ciano.

### Campi form
Sfondo bianco, bordo 1px Field Border, 6px, altezza 50px. Focus: bordo Deep Teal con anello 3px al 20%. Messaggi di esito in riquadri verde o rosso tenui con bordo.

### Navigation
Header Night Ink sticky, filetto inferiore. Link Manrope 600 0.93rem in grigio freddo; hover bianco su velo 6%; pagina corrente con sottolineatura interna da 2px ciano. Logo Sora: "Habla" 800, "Smart" 300, con barretta ciano da 3px sotto. Mobile: pulsante 44px e pannello a tendina.

### FAQ
Voci a filetto con summary Sora 600, indicatore "+" / "–" in teal.

## Do's and Don'ts

### Do:
- **Do** alternare fasce ink, ink-raised, paper e white, separandole con filetti da 1px.
- **Do** usare un solo accento per fascia: Cyan Signal su scuro, Deep Teal su chiaro.
- **Do** mostrare lavori reali in cornici browser; per un lavoro non ancora online usare il riquadro scuro "in arrivo".
- **Do** esprimere servizi e prezzi come righe o tabelle filettate.
- **Do** mantenere angoli a 6px sui controlli e 8px sui contenitori.
- **Do** rispettare prefers-reduced-motion; l'unico movimento e' l'entrata dell'hero (translateY 14px, 700ms).

### Don't:
- **Don't** usare card con icone o emoji per i servizi.
- **Don't** usare pulsanti a pillola, gradienti, testo sfumato o bagliori.
- **Don't** aggiungere ombre fuori dalle cornici browser.
- **Don't** impostare Sora con tracking positivo o Manrope per i titoli.
- **Don't** usare il ciano come riempimento di grandi superfici; resta segnale.
- **Don't** mostrare come completato un lavoro che non e' online.
