import { MottoField } from './motto-field'

export function MottoTitle() {
  return (
    <h2 className="gd-hero-title gd-manifesto" aria-label="Make machines that make machines, take action that enables action.">
      <span className="gd-manifesto-line" aria-hidden="true">
        <span className="gd-manifesto-mark">“</span>Make machines that <em>make machines,</em>
      </span>{' '}
      <span className="gd-manifesto-line" aria-hidden="true">
        take action that <em>enables action.</em><span className="gd-manifesto-mark">”</span>
      </span>
    </h2>
  )
}

export function Motto() {
  return (
    <section className="home-motto">
      <MottoField />
      <div>
        <p className="eyebrow">My motto</p>
        <MottoTitle />
      </div>
    </section>
  )
}
