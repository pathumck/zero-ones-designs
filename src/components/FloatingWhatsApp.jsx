import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  return (
    <a
      className="fab"
      href={whatsappLink('general')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Zero Ones Designs on WhatsApp"
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span className="fab__label">WhatsApp</span>
    </a>
  );
}
