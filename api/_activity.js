// Shared by the functions in this folder. Vercel does not publish files that start with "_".
export const user = 'theayushgupta08';

export const load = async (url, options) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000), ...options });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response;
};

const isValid = (days) =>
  days?.length > 300 && days.every(({ date, count, level }) => date && Number.isInteger(count) && level >= 0 && level <= 4);

// Answers with the first source that works. Each one returns { days: [{ date, count, level }] }.
export const respond = async (sources) => {
  for (const source of sources) {
    try {
      const activity = await source();
      if (!isValid(activity.days)) throw new Error('Unexpected calendar format');
      return Response.json(activity, {
        // Vercel keeps one copy for five minutes, so most visitors never wait on the source.
        headers: { 'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=60' },
      });
    } catch (error) {
      console.error(error);
    }
  }
  return Response.json({ error: 'Activity is unavailable' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
};
