// Vercel function: the last year of GitHub contributions as JSON.
// It reads the public profile calendar, so it needs no token or setup.
const user = 'theayushgupta08';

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

const load = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response;
};

const sources = [
  async () => parseCalendar(await (await load(`https://github.com/users/${user}/contributions`)).text()),
  // Backup in case GitHub changes its page.
  async () => (await (await load(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`)).json()).contributions,
];

const isValid = (days) =>
  days?.length > 300 && days.every(({ date, count, level }) => date && Number.isInteger(count) && level >= 0 && level <= 4);

export async function GET() {
  for (const source of sources) {
    try {
      const days = await source();
      if (!isValid(days)) throw new Error('Unexpected calendar format');
      return Response.json({ days }, {
        // Vercel keeps one copy for five minutes, so visitors never wait on GitHub.
        headers: { 'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=60' },
      });
    } catch (error) {
      console.error(error);
    }
  }
  return Response.json({ error: 'Contributions are unavailable' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
}
