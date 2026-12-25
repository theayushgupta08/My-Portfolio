import { useEffect, useState } from 'react';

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

// `source` is the name of a function in the api folder, and `noun` is what it counts.
const Activity = ({ title, source, noun, profile }) => {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/${source}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.status))))
      .then(setData)
      .catch(() => controller.signal.aborted || setFailed(true));
    return () => controller.abort();
  }, [source]);

  const days = data?.days;
  const stats = days && summarize(days);
  const facts = [
    data?.solved && ['Last year', plural(stats.total, noun)],
    [days ? format(days.at(-1).date, { month: 'long' }) : 'This month', stats && plural(stats.thisMonth, noun)],
    ['Active', stats && plural(stats.active, 'day')],
    ['Longest streak', stats && plural(stats.longest, 'day')],
  ].filter(Boolean);

  return (
    <section id={source} className="activity">
      <h2>{title}</h2>
      {failed ? (
        <p><a className="profile" href={profile}>See my {noun}s on {title}</a></p>
      ) : (
        <div className="year-view" aria-busy={!days}>
          <p className="total">
            <strong>{stats ? (data.solved ?? stats.total).toLocaleString('en') : '\u2013'}</strong>
            <span>{data?.solved ? 'problems solved' : `${noun}s in the last year`}</span>
          </p>
          <dl>
            {facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value ?? '\u2013'}</dd></div>
            ))}
          </dl>
          <div className="calendar" aria-hidden="true" onPointerLeave={() => setHovered(null)}>
            {(days ?? placeholder).map((day, index) => (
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
                ? `${plural(hovered.count, noun)} on ${format(hovered.date, { day: 'numeric', month: 'long', year: 'numeric' })}`
                : days && `${format(days[0].date, { month: 'short', year: 'numeric' })} to today`}
            </span>
            <a className="profile" href={profile}>View my {title}</a>
          </div>
        </div>
      )}
    </section>
  );
};

export default Activity;
