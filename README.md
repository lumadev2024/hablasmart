# Habla Smart — sito della web agency

Sito di **hablasmart.it**: siti web, e-commerce Shopify e software su misura per professionisti e attività locali.

**Stack:** Astro 4 · TypeScript · CSS con variabili · Vercel (hosting + funzioni `/api`) · Supabase (richieste di contatto)

La documentazione (strategia, prezzi, tono di voce, architettura) è nel repo `hablasmart_manual`.

## Comandi

```bash
npm install
npm run dev       # sviluppo su http://localhost:4321
npm run build     # build statica in dist/
npm run preview   # anteprima della build
```

## Struttura

- `src/pages/` — Home, Servizi, Lavori, Prezzi, Chi siamo, Contatti, Blog, Privacy, Cookie
- `src/config.ts` — email, numero WhatsApp, prezzi e progetti del portfolio (un solo posto da modificare)
- `src/styles/` — `global.css` (base) e `agency.css` (sezioni del sito)
- `src/content/blog/` — articoli in Markdown
- `api/contatto.ts` — riceve il modulo contatti e lo salva su Supabase (tabella `leads`)
- `api/subscribe.ts` — iscrizione newsletter (non usata dal sito attuale)

## Variabili d'ambiente (Vercel)

| Nome | Uso |
|---|---|
| `SUPABASE_URL` | Indirizzo del progetto Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Chiave lato server. Mai nel codice. |

La tabella `leads` si crea con `hablasmart_manual/03_sito/supabase-leads.sql`.

## Da completare

- Impostare `WHATSAPP_NUMBER` in `src/config.ts`.
- Aggiungere `public/og-image.jpg` (1200×630) per le anteprime social.
- Pubblicare il portfolio del negozio di ottica quando è online.
