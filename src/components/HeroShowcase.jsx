import { HERO_SHOWCASE, PORTFOLIO_ITEMS } from '../data/portfolio';
import { responsiveImg } from '../utils/images';

const find = (id) => PORTFOLIO_ITEMS.find((item) => item.id === id);

export default function HeroShowcase({ onOpen }) {
  const pieces = [
    { key: 'website', className: 'hs__item hs__website', item: find(HERO_SHOWCASE.website) },
    { key: 'social', className: 'hs__item hs__social', item: find(HERO_SHOWCASE.social) },
    { key: 'cv', className: 'hs__item hs__cv', item: find(HERO_SHOWCASE.cv) },
  ].filter((p) => p.item);

  return (
    <div className="hv">
      <div className="hv__grid" aria-hidden="true" />

      {pieces.map(({ key, className, item }) => (
        <button
          key={key}
          type="button"
          className={className}
          onClick={() => onOpen(item)}
          aria-label={`Open preview: ${item.title}`}
        >
          <img {...responsiveImg(item, '(max-width: 640px) 80vw, 480px')} alt={item.title} decoding="async" />
        </button>
      ))}

      <span className="hv__tag hv__tag--two" aria-hidden="true">Selected work</span>
    </div>
  );
}
