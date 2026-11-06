import Reveal from '../components/Reveal.jsx';
import { PROCESS_STEPS } from '../data/services';

export default function Process() {
  return (
    <section id="process" className="section section--alt" aria-labelledby="process-title">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Process</p>
          <h2 id="process-title" className="section__title">
            From message to <em>delivery.</em>
          </h2>
          <p className="section__lead">A simple four-step flow, all handled over WhatsApp.</p>
        </Reveal>

        <ol className="steps">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 100} className="step">
              <span className="step__num">{step.number}</span>
              <span className="step__node" aria-hidden="true" />
              <h3 className="step__title">{step.title}</h3>
              <p className="step__text">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
