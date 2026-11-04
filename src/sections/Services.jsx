import { FileText, Monitor, LayoutGrid, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import ZeroOneMark from '../components/ZeroOneMark.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { SERVICES } from '../data/services';

const ICONS = { cv: FileText, website: Monitor, social: LayoutGrid };

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section__head section__head--row section__head--end">
          <div>
            <p className="eyebrow">Services</p>
            <h2 id="services-title" className="section__title">
              What we <em>design.</em>
            </h2>
            <p className="section__lead">
              Three focused services. Pick one, message us on WhatsApp, and we'll take it from there.
            </p>
          </div>
          <ZeroOneMark />
        </Reveal>

        <ul className="services">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal as="li" key={service.id} delay={i * 90} className="service">
                <span className="service__index" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="service__icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={1.5} />
                </span>
                <h3 className="service__title">{service.title}</h3>
                <p className="service__text">{service.description}</p>
                {service.startingPrice && (
                  <p className="service__price">{service.startingPrice}</p>
                )}
                <WhatsAppButton
                  messageKey={service.messageKey}
                  variant="outline"
                  icon={false}
                  className="service__cta"
                >
                  {service.cta}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </WhatsAppButton>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
