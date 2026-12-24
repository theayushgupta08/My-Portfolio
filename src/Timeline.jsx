import { useRef, useState } from 'react';
import { education, experience } from './data';

const entries = [
  ...education.map((item) => ({ ...item, kind: 'study', href: '#education' })),
  ...experience.map((item) => ({ ...item, kind: 'work', href: '#experience' })),
].sort((a, b) => a.from.localeCompare(b.from));

const today = new Date();
const now = today.getFullYear() + today.getMonth() / 12;
const toYear = (value) => {
  const [year, month] = value.split('-').map(Number);
  return year + (month - 1) / 12;
};

const start = Math.floor(toYear(entries[0].from));
const end = today.getFullYear() + 1;
const years = Array.from({ length: end - start }, (_, i) => start + i);
const percent = (year) => ((year - start) / (end - start)) * 100;

const monthAt = (fraction) => {
  const months = Math.floor(fraction * (end - start) * 12);
  return new Date(start, months).toLocaleDateString('en', { month: 'short', year: 'numeric' });
};

const Timeline = () => {
  const scale = useRef(null);
  const [cursor, setCursor] = useState(null);

  const track = (event) => {
    if (event.pointerType === 'touch') return;
    const box = scale.current.getBoundingClientRect();
    const fraction = (event.clientX - box.left) / box.width;
    setCursor(fraction >= 0 && fraction < 1 ? fraction : null);
  };

  return (
    <nav className="timeline" aria-label="Career timeline" onPointerMove={track} onPointerLeave={() => setCursor(null)}>
      <div className="scale" ref={scale} aria-hidden="true">
        {years.map((year) => (
          <span className="year" key={year} style={{ left: `${percent(year)}%` }}>{year}</span>
        ))}
        {cursor !== null && (
          <span className="cursor" style={{ left: `${cursor * 100}%` }}><b>{monthAt(cursor)}</b></span>
        )}
      </div>

      <ol>
        {entries.map((item, index) => {
          const left = percent(toYear(item.from));
          // An end month counts in full, so the bar runs to the start of the next one.
          const right = percent(item.to ? toYear(item.to) + 1 / 12 : now);
          return (
            <li key={item.title}>
              <a href={item.href} className={item.kind}>
                <span className="label">
                  <strong>{item.short ?? item.title}</strong>
                  <span>{item.place.split(',')[0]}</span>
                </span>
                <span className="lane">
                  <span
                    className={item.to ? 'bar' : 'bar ongoing'}
                    style={{ left: `${left}%`, width: `${right - left}%`, '--order': index }}
                  />
                  <span
                    className="date"
                    style={right > 65 ? { right: `${100 - left}%` } : { left: `${right}%` }}
                  >
                    {item.date}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Timeline;
