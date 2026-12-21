import { useLang } from '../i18n';
import './Speakers.css';

export default function Speakers() {
  const { c } = useLang();
  const S = c.speakers;

  return (
    <section id="speakers" className="section section--white speakers">
      <div className="container">
        <span className="label">{S.label}</span>
        <h2 className="speakers__title">{S.title}</h2>
        <div className="brand-line" />
        <p className="speakers__sub">{S.sub}</p>

        <div className="speakers__grid">
          {S.people.map(p => (
            <div key={p.name} className="speakers__card glass">
              <div className="speakers__photo-wrap">
                {p.photo ? (
                  <img
                    className="speakers__photo"
                    src={p.photo}
                    alt={p.name}
                    loading="lazy"
                    style={p.photoPos ? { objectPosition: p.photoPos } : undefined}
                  />
                ) : (
                  <div className="speakers__photo-placeholder">
                    <span className="speakers__initials">
                      {p.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                )}
              </div>
              <div className="speakers__info">
                <p className="speakers__name">{p.name}</p>
                {(p.title || p.org) && (
                  <p className="speakers__affil">
                    {[p.title, p.org].filter(Boolean).join(' — ')}
                  </p>
                )}
                {p.email && (
                  <a href={`mailto:${p.email}`} className="speakers__email">{p.email}</a>
                )}
                <p className="speakers__topic">{p.topic}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
