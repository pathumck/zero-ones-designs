import { BRAND } from '../data/siteConfig';

export default function Logo({ href = '#home', onClick }) {
  return (
    <a className="logo" href={href} onClick={onClick} aria-label={`${BRAND.name}, home`}>
      <span className="logo__mark" aria-hidden="true">
        <span className="logo__zero" />
        <span className="logo__one" />
      </span>
      <span className="logo__text">
        <span>{BRAND.wordmarkTop}</span>
        <span>{BRAND.wordmarkBottom}</span>
      </span>
    </a>
  );
}
