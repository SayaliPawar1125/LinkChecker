
import type { LinkCheckSummary } from '../services/linkService';

type SummaryCardsProps = {
  summary: LinkCheckSummary | null;
};

function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      title: 'Total URLs',
      value: summary?.total,
      icon: 'bi-link-45deg',
      color: 'blue',
    },
    {
      title: 'Working',
      value: summary?.working,
      icon: 'bi-check-circle',
      color: 'green',
    },
    {
      title: 'Broken',
      value: summary?.broken,
      icon: 'bi-exclamation-circle',
      color: 'red',
    },
    {
      title: 'Restricted',
      value: summary?.restricted,
      icon: 'bi-lock',
      color: 'orange',
    },
    {
      title: 'Invalid',
      value: summary?.invalid,
      icon: 'bi-x-circle',
      color: 'purple',
    },
    {
      title: 'Errors',
      value: summary?.errors,
      icon: 'bi-activity',
      color: 'cyan',
    },
  ];

  return (
    <section className="overview-section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">ANALYTICS</div>
          <h5 className="fw-bold mb-1">Scan Overview</h5>
          <p className="panel-subtitle mb-0">
            {summary
              ? 'Summary of your latest URL scan.'
              : 'Results summary will appear after your first scan.'}
          </p>
        </div>

        <span className="tag">
          {summary ? 'SCAN COMPLETED' : 'NO SCAN YET'}
        </span>
      </div>

      <div className="row g-3 mt-2">
        {cards.map((card) => (
          <div className="col-6 col-xl-4" key={card.title}>
            <div className="metric-card h-100">
              <div className="d-flex justify-content-between align-items-center">
                <span className="metric-title">{card.title}</span>
                <i className={`bi ${card.icon} ${card.color} metric-icon`}></i>
              </div>

              <h2 className="metric-value mt-3 mb-0">
                {card.value ?? '—'}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SummaryCards;
