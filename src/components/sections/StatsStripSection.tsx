import { STATS_STRIP } from '@/data/marketing-data';
import { OdometerNumber } from '@/components/common/OdometerNumber';

export function StatsStripSection() {
  const repeatedStats = [...STATS_STRIP, ...STATS_STRIP];

  return (
    <section className="sec-5-home-3 overflow-hidden">
      <div className="pt-60 pb-60 bg-neutral-900 changeless">
        <div className="d-flex align-items-center justify-content-center gap-5 scroll-move-right">
          {repeatedStats.map((stat, idx) => (
            <div key={`${stat.label}-${idx}`} className="text-center">
              <h2 className="h2 fz-ds-2 fw-400 mb-1 text-white">
                <OdometerNumber prefix={stat.prefix} count={stat.count} suffix={stat.suffix} />
              </h2>
              <h3 className="h6 fw-450 text-white mb-0">{stat.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
