// Vercel function: the last year of GitHub contributions as JSON.
// It reads the public profile calendar, so it needs no token or setup.
import { load, respond, user } from './_activity.js';

export const parseCalendar = (html) => {
  const counts = new Map();
  for (const [, id, count] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/g)) {
    counts.set(id, count === 'No' ? 0 : Number(count.replaceAll(',', '')));
  }

  const days = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date=[^>]*>/g)) {
    const read = (name) => cell.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
    days.push({ date: read('data-date'), count: counts.get(read('id')), level: Number(read('data-level')) });
  }
  return days.sort((a, b) => a.date.localeCompare(b.date));
};

const sources = [
  async () => ({ days: parseCalendar(await (await load(`https://github.com/users/${user}/contributions`)).text()) }),
  // Backup in case GitHub changes its page.
  async () => ({ days: (await (await load(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`)).json()).contributions }),
];

export const GET = () => respond(sources);
