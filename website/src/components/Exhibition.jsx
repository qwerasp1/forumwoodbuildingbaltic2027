import { useLang, INDUSTRY_PARTNERS } from '../i18n';
import './Exhibition.css';

const ArrowIcon = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function Exhibition() {
  const { c } = useLang();
  const E = c.exhibition;

  return (
    <section id="exhibition" className="section section--white exhibition">
      <div className="container">
        <span className="label">{E.label}</span>
        <h2 className="exh__title">{E.title}</h2>
        <div className="brand-line" />

        {/* Full-width photo banner */}
        <figure className="exh__banner">
          <img
            src="/loodusmaja-interior-44.jpg"
            alt="Timber structure interior — Loodusmaja 'Taru', Tallinn"
          />
          <figcaption>{E.bannerCaption}</figcaption>
        </figure>

        <div className="exh__grid">
          {/* Main text */}
          <div className="exh__main">
            <p className="exh__lead">{E.lead}</p>

            <blockquote className="exh__quote">{E.quote}</blockquote>

            <div className="exh__details">
              {E.details.map(({ label, value, href }) => (
                <div key={label} className="exh__detail-row">
                  <span className="exh__detail-label">{label}</span>
                  {href
                    ? <a href={href} className="exh__detail-val exh__detail-link">{value}</a>
                    : <span className="exh__detail-val">{value}</span>
                  }
                </div>
              ))}
            </div>

            <div className="exh__plans">
              <span className="label label--muted">{E.floorPlansLabel}</span>
              {E.floorPlans.map(({ name, url }) => (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="exh__plan-link">
                  {name}
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="exh__sidebar">
            <div className="exh__cta glass">
              <span className="label">{E.ctaLabel}</span>
              <h3>{E.ctaTitle}</h3>
              <p>{E.ctaBody}</p>
              <a
                href="mailto:hugo.karre@forum-holz.com?subject=Exhibition%20Interest%20FWBB%202027"
                className="btn btn--brand"
              >
                {E.ctaButton}
              </a>
              <div className="exh__contact">
                <strong>{E.contactName}</strong>
                <span>{E.contactOrg}</span>
                <span>{E.contactAddr}</span>
                <a href="tel:+436601442020">{E.contactPhone}</a>
              </div>
            </div>

            <div className="exh__downloads glass">
              <span className="label label--muted">{E.downloadsLabel}</span>
              {E.downloads.map(({ name, url }) => (
                <a key={url} href={url}
                  target="_blank" rel="noopener noreferrer" className="exh__plan-link">
                  {name}
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Exhibitor & Sponsor packages */}
        <div className="exh__packages">
          <span className="label">{E.packagesLabel}</span>
          <h3 className="exh__sub-title">{E.packagesTitle}</h3>
          <p className="exh__sub-note">{E.packagesSub}</p>

          <div className="exh__table-wrap">
            <table className="exh__table">
              <thead>
                <tr>
                  <th scope="col" className="exh__th-feature" />
                  {E.packagesColumns.map(col => (
                    <th key={col} scope="col">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="exh__row--price">
                  <td>{E.packagesPriceRowLabel}</td>
                  {E.packagesPrices.map(price => (
                    <td key={price} className="exh__cell-price">{price}</td>
                  ))}
                </tr>
                {E.packagesRows.map(row => (
                  <tr key={row.label}>
                    <td className="exh__cell-feature">{row.label}</td>
                    {row.values.map((value, i) => (
                      <td key={i} className={value === '✓' ? 'exh__cell-mark' : ''}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="exh__footnote">{E.packagesFootnote}</p>
        </div>

        {/* Industry partners — Forum Wood series partners (not conference-exclusive) */}
        <div className="exh__partners">
          <span className="label">{E.industryPartnersLabel}</span>

          <div className="exh__partners-group">
            <span className="exh__partners-tier">{E.industryPartnersPremium}</span>
            <div className="exh__partners-row">
              {INDUSTRY_PARTNERS.filter(p => p.tier === 'premium').map(({ id, name, logo }) => (
                <span key={id} className="exh__partner-logo exh__partner-logo--premium" title={name}>
                  <img src={logo} alt={name} />
                </span>
              ))}
            </div>
          </div>

          <div className="exh__partners-group">
            <span className="exh__partners-tier">{E.industryPartnersPartners}</span>
            <div className="exh__partners-row">
              {INDUSTRY_PARTNERS.filter(p => p.tier === 'partner').map(({ id, name, logo }) => (
                <span key={id} className="exh__partner-logo exh__partner-logo--partner" title={name}>
                  <img src={logo} alt={name} />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Exhibitor practical information */}
        <div className="exh__info">
          <span className="label label--muted">{E.infoLabel}</span>
          <h3 className="exh__sub-title">{E.infoTitle}</h3>
          <div className="exh__info-list">
            {E.infoItems.map(({ label, value }) => (
              <div key={label} className="exh__info-row">
                <span className="exh__info-label">{label}</span>
                <span className="exh__info-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
