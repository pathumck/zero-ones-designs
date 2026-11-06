import Reveal from '../components/Reveal.jsx';
import { PRINCIPLES } from '../data/services';

export default function Why() {
  return (
    <section id="why" className="section" aria-labelledby="why-title">
      <div className="container why">
        <Reveal className="why__intro">
          <p className="eyebrow">Why Zero Ones Designs</p>
          <h2 id="why-title" className="section__title">
            Design with <em>intent.</em>
          </h2>
          <p className="section__lead">
            How we approach every project, whether it's a single CV or a full portfolio website.
          </p>
        </Reveal>

        <ul className="principles">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 2) * 80} className="principle">
              <span className="principle__n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
