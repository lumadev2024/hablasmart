/**
 * Dati di contatto e costanti del sito.
 * Un solo posto da modificare quando cambia un recapito.
 */

export const EMAIL = 'info@hablasmart.it';

/**
 * Numero WhatsApp in formato internazionale, senza + e senza spazi
 * (esempio: '393331234567').
 * Se resta vuoto, i pulsanti WhatsApp rimandano alla pagina contatti.
 */
export const WHATSAPP_NUMBER = '393483691105';

export function whatsappLink(message = 'Ciao, vorrei un preventivo per il mio sito.'): string {
  if (!WHATSAPP_NUMBER) return '/contatti/';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const hasWhatsapp = WHATSAPP_NUMBER !== '';

export const PRICES = {
  vetrina: 'da 600 €',
  ecommerce: 'da 1.800 €',
  software: 'su preventivo',
  assistenza: 'da 29 €/mese',
};

export const PROJECTS = [
  {
    name: 'Studio Dentistico Giuffrè',
    type: 'Sito vetrina',
    who: 'Studio dentistico · Portici e Vico Equense',
    url: 'https://www.studiodentisticogianlucagiuffre.it',
    host: 'studiodentisticogianlucagiuffre.it',
    image: '/lavori/giuffre.jpg',
    alt: 'Home page del sito dello Studio Dentistico Giuffrè',
    text: 'Quattro generazioni di odontoiatri, due sedi, una pagina chiara per ogni trattamento. Chi cerca "implantologia" o "ortodonzia" trova subito risposta e prenota.',
  },
  {
    name: 'Dott. Licciardiello',
    type: 'Sito vetrina',
    who: 'Nutrizionista sportivo · Villaricca, Agerola, Caserta',
    url: 'https://www.dottlicciardiello.it',
    host: 'dottlicciardiello.it',
    image: '/lavori/licciardiello.jpg',
    alt: 'Home page del sito del nutrizionista sportivo Dott. Licciardiello',
    text: 'Un sito pensato per atleti e sportivi: servizi, metodo, percorsi, sedi e FAQ. Il pulsante per prenotare su WhatsApp è sempre a portata di dito.',
  },
  {
    name: "L'Ottico",
    type: 'E-commerce',
    who: 'Negozio di occhiali online',
    url: '',
    host: '',
    image: '',
    alt: '',
    text: 'Un negozio online completo per vendere occhiali. In arrivo: lo stiamo finendo.',
  },
];
