import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton.jsx';
import { PORTFOLIO_CATEGORIES } from '../data/portfolio';

export default function PortfolioModal({ item, onClose }) {
  const closeRef = useRef(null);
  const label = PORTFOLIO_CATEGORIES.find((c) => c.id === item.category)?.label;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const nodes = document.querySelectorAll('.modal [href], .modal button');
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal__close"
          aria-label="Close preview"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="modal__inner">
          <div className={`modal__media modal__media--${item.size}`}>
            <img src={item.image} alt={item.title} />
          </div>

          <div className="modal__body">
            <p className="eyebrow">{label}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <WhatsAppButton messageKey={item.category}>Request something similar</WhatsAppButton>
          </div>
        </div>
      </div>
    </div>
  );
}
