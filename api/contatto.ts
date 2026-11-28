// api/contatto.ts
// Vercel Serverless Function: salva le richieste di contatto in Supabase (tabella "leads").
// Schema della tabella: vedi hablasmart_manual/03_sito/supabase-leads.sql
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metodo non consentito' });
  }

  const body = (req.body ?? {}) as Record<string, unknown>;

  // Honeypot: i bot compilano il campo nascosto. Rispondiamo OK senza salvare.
  if (clean(body.website, 200)) {
    return res.status(200).json({ success: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const phone = clean(body.phone, 40);
  const service = clean(body.service, 60);
  const situation = clean(body.situation, 120);
  const budget = clean(body.budget, 60);
  const note = clean(body.message, 4000);
  // Situazione e budget non hanno colonne dedicate: li aggiungiamo in testa al messaggio.
  const extras = [situation && `Situazione: ${situation}`, budget && `Budget: ${budget}`].filter(Boolean).join('\n');
  const message = [extras, note].filter(Boolean).join('\n\n') || '(nessun messaggio)';

  if (!name || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Dati non validi' });
  }
  if (!body.consent) {
    return res.status(400).json({ error: 'Consenso mancante' });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error('Env vars mancanti: SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY');
    return res.status(500).json({ error: 'Configurazione server mancante' });
  }

  const supabase = createClient(url, key);
  const { error } = await supabase
    .from('leads')
    .insert({ name, email, phone: phone || null, service: service || null, message });

  if (error) {
    console.error('Supabase error:', error);
    return res.status(500).json({ error: 'Errore del server' });
  }

  return res.status(200).json({ success: true });
}
