import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../utils/whatsapp';

export default function WhatsAppButton({
  messageKey = 'general',
  children,
  variant = 'primary',
  icon = true,
  className = '',
  ...rest
}) {
  return (
    <a
      className={`btn btn--${variant} ${className}`}
      href={whatsappLink(messageKey)}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {icon && <MessageCircle size={18} aria-hidden="true" />}
      <span>{children}</span>
    </a>
  );
}
