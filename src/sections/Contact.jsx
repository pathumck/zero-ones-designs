import { MessageCircle } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { WHATSAPP } from '../data/siteConfig';

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact">
          <div className="contact__glow" aria-hidden="true" />
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="contact__title">
            Have a project <em>in mind?</em>
          </h2>
          <p className="contact__lead">Let's create something that represents you properly.</p>
          <div className="contact__actions">
            <WhatsAppButton messageKey="general" className="btn--lg">
              Chat on WhatsApp
            </WhatsAppButton>
            <p className="contact__number">
              <MessageCircle size={16} aria-hidden="true" />
              <span>
                WhatsApp <strong>{WHATSAPP.display}</strong>
              </span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
