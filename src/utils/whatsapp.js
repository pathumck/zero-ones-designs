import { WHATSAPP, WHATSAPP_MESSAGES } from '../data/siteConfig';

export function whatsappLink(key = 'general') {
  const message = WHATSAPP_MESSAGES[key] ?? WHATSAPP_MESSAGES.general;
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(message)}`;
}
