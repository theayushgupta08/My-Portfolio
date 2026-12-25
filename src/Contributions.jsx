import { useEffect, useState } from 'react';
import { links } from './data';

const profile = links.find(({ text }) => text === 'GitHub').url;
const placeholder = Array.from({ length: 371 }, (_, index) => ({ date: index, level: 0 }));

// Dates are calendar days, so read them as UTC to avoid shifting by time zone.
const format = (date, options) => new Date(date).toLocaleDateString('en', { timeZone: 'UTC', ...options });
const plural = (count, word) => `${count.toLocaleString('en')} ${word}${count === 1 ? '' : 's'}`;

const summarize = (days) => {
  const month = days.at(-1).date.slice(0, 7);
  let streak = 0;
  let longest = 0;
  let total = 0;
  let thisMonth = 0;
  for (const { date, count } of days) {
    streak = count ? streak + 1 : 0;
    longest = Math.max(longest, streak);
    total += count;
    if (date.startsWith(month)) thisMonth += count;
  }
  return { total, thisMonth, longest, active: days.filter(({ count }) => count).length };
};

const Contributions = () => {
  const [days, setDays] = useState(null);
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/contributions', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.status))))
      .then((data) => setDays(data.days))
      .catch(() => controller.signal.aborted || setFailed(true));
    return () => controller.abort();
  }, []);

  const stats = days && summarize(days);
  const cells = days ?? placeholder;

  return (
    <section id="github">
      <h2>GitHub</h2>
      {failed ? (
        <p><a className="profile" href={profile}>See my contributions on GitHub</a></p>
      ) : (
        <div className="github" aria-busy={!days}>
          <p className="total">
            <strong>{stats ? stats.total.toLocaleString('en') : '\u2013'}</strong>
            <span>contributions in the last year</span>
          </p>
          <dl>
            <div><dt>{days ? format(days.at(-1).date, { month: 'long' }) : 'This month'}</dt><dd>{stats ? plural(stats.thisMonth, 'contribution') : '\u2013'}</dd></div>
            <div><dt>Active</dt><dd>{stats ? plural(stats.active, 'day') : '\u2013'}</dd></div>
            <div><dt>Longest streak</dt><dd>{stats ? plural(stats.longest, 'day') : '\u2013'}</dd></div>
          </dl>
          <div className="calendar" aria-hidden="true" onPointerLeave={() => setHovered(null)}>
            {cells.map((day, index) => (
              <i
                key={day.date}
                data-level={day.level}
                style={index === 0 && days ? { gridRow: new Date(day.date).getUTCDay() + 1 } : undefined}
                onPointerEnter={days ? () => setHovered(day) : undefined}
              />
            ))}
          </div>
          <div className="legend">
            <span aria-hidden="true">
              {hovered
                ? `${plural(hovered.count, 'contribution')} on ${format(hovered.date, { day: 'numeric', month: 'long', year: 'numeric' })}`
                : days && `${format(days[0].date, { month: 'short', year: 'numeric' })} to today`}
            </span>
            <a className="profile" href={profile}>View my GitHub</a>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contributions;
