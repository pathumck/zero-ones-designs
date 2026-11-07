import Logo from '../components/Logo.jsx';
import { BRAND, FOOTER_LINKS, WHATSAPP } from '../data/siteConfig';
import { whatsappLink } from '../utils/whatsapp';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p>{BRAND.footerDescription}</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <h2 className="footer__h">Links</h2>
          <ul>
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__contact">
          <h2 className="footer__h">WhatsApp</h2>
          <a href={whatsappLink('general')} target="_blank" rel="noopener noreferrer">
            {WHATSAPP.display}
          </a>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>
          © {BRAND.year} {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
