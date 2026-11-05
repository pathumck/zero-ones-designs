import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import PortfolioModal from '../components/PortfolioModal.jsx';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolio';
import { responsiveImg } from '../utils/images';

const GAP = 16;

const ASPECT = { tall: 1414 / 2000, wide: 1586 / 992, square: 1 };

// Splits items into rows whose scaled heights are closest to targetHeight, so rows fill the width.
function buildRows(items, width, targetHeight) {
  const n = items.length;
  if (!n) return [];
  if (width < 640) return items.map((item) => [item]);

  const ar = items.map((i) => ASPECT[i.size] ?? 1);
  const rowHeight = (from, to) => {
    let sum = 0;
    for (let k = from; k < to; k += 1) sum += ar[k];
    return (width - GAP * (to - from - 1)) / sum;
  };

  const best = Array(n + 1).fill(Infinity);
  const prev = Array(n + 1).fill(0);
  best[0] = 0;
  for (let i = 1; i <= n; i += 1) {
    for (let j = Math.max(0, i - 5); j < i; j += 1) {
      const diff = rowHeight(j, i) - targetHeight;
      const cost = best[j] + diff * diff;
      if (cost < best[i]) {
        best[i] = cost;
        prev[i] = j;
      }
    }
  }
  const rows = [];
  for (let i = n; i > 0; i = prev[i]) rows.unshift(items.slice(prev[i], i));
  return rows;
}

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(null);
  const [width, setWidth] = useState(1200);
  const gridRef = useRef(null);
  const close = useCallback(() => setActive(null), []);

  useLayoutEffect(() => {
    const node = gridRef.current;
    if (!node) return undefined;
    const update = () => setWidth(node.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const items =
    filter === 'all' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((i) => i.category === filter);

  const targetHeight = width >= 1000 ? 400 : 300;
  const rows = useMemo(() => buildRows(items, width, targetHeight), [items, width, targetHeight]);

  return (
    <section id="portfolio" className="section section--alt" aria-labelledby="portfolio-title">
      <div className="container">
        <Reveal className="section__head section__head--row">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h2 id="portfolio-title" className="section__title">
              Selected <em>work.</em>
            </h2>
          </div>
          <div className="filters" role="group" aria-label="Filter portfolio by category">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`chip ${filter === cat.id ? 'chip--active' : ''}`}
                aria-pressed={filter === cat.id}
                onClick={() => setFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="work" ref={gridRef}>
          {rows.map((row) => (
            <ul className="work__row" key={row[0].id}>
              {row.map((item) => (
                <li
                  key={item.id}
                  className="work__item"
                  style={{ '--ar': ASPECT[item.size] ?? 1 }}
                >
                  <button
                    type="button"
                    className="work__btn"
                    onClick={() => setActive(item)}
                    aria-label={`Open preview: ${item.title}`}
                  >
                    <div className="work__media">
                      <img
                        {...responsiveImg(
                          item,
                          '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw'
                        )}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="work__overlay">
                      <span className="work__cat">
                        {PORTFOLIO_CATEGORIES.find((c) => c.id === item.category)?.label}
                      </span>
                      <span className="work__title">{item.title}</span>
                      <span className="work__zoom" aria-hidden="true">
                        <Maximize2 size={16} />
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {active && <PortfolioModal item={active} onClose={close} />}
    </section>
  );
}
