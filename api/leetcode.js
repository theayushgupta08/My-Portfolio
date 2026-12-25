// Vercel function: the last year of LeetCode submissions as JSON.
// It reads public profile data, so it needs no token or setup.
import { load, respond, user } from './_activity.js';

const DAY = 86400;

// LeetCode sends { "<seconds at midnight UTC>": count } and leaves out days without submissions.
export const toDays = (calendar, now = Date.now()) => {
  const today = Math.floor(now / 1000 / DAY) * DAY;
  // Like GitHub, start on the Sunday 52 weeks before this week.
  const start = today - (new Date(today * 1000).getUTCDay() + 52 * 7) * DAY;
  const days = [];
  for (let time = start; time <= today; time += DAY) {
    const count = calendar[time] ?? 0;
    const level = [1, 3, 6, 10].filter((least) => count >= least).length;
    days.push({ date: new Date(time * 1000).toISOString().slice(0, 10), count, level });
  }
  return days;
};

const query = `query ($user: String!, $year: Int!, $lastYear: Int!) {
  matchedUser(username: $user) {
    thisYear: userCalendar(year: $year) { submissionCalendar }
    lastYear: userCalendar(year: $lastYear) { submissionCalendar }
    submitStats { acSubmissionNum { difficulty count } }
  }
}`;

const sources = [
  async () => {
    const year = new Date().getUTCFullYear();
    const response = await load('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Referer: `https://leetcode.com/u/${user}/` },
      body: JSON.stringify({ query, variables: { user, year, lastYear: year - 1 } }),
    });
    const { matchedUser } = (await response.json()).data;
    return {
      days: toDays({
        ...JSON.parse(matchedUser.lastYear.submissionCalendar),
        ...JSON.parse(matchedUser.thisYear.submissionCalendar),
      }),
      solved: matchedUser.submitStats.acSubmissionNum.find(({ difficulty }) => difficulty === 'All').count,
    };
  },
  // Backup in case LeetCode turns the server away.
  async () => {
    const data = await (await load(`https://alfa-leetcode-api.onrender.com/userProfile/${user}`)).json();
    if (!data.submissionCalendar) throw new Error('No calendar in the backup');
    return { days: toDays(data.submissionCalendar), solved: data.totalSolved };
  },
];

export const GET = () => respond(sources);
