import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "Moudjib16";
const TOKEN = process.env.GITHUB_TOKEN;

const GRAPHQL_ENDPOINT = "https://api.github.com/graphql";

async function graphql(query, variables = {}) {
  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": `${USERNAME}-profile-stats`,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL HTTP ${res.status}: ${await res.text()}`);
  }

  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(`GitHub GraphQL error: ${JSON.stringify(json.errors)}`);
  }
  return json.data;
}

async function fetchStats(username) {
  const baseQuery = `
    query($login: String!) {
      user(login: $login) {
        name
        createdAt
        pullRequests(first: 1) { totalCount }
        issues(first: 1) { totalCount }
        repositoriesContributedTo(first: 1, contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]) {
          totalCount
        }
        contributionsCollection {
          contributionYears
          totalCommitContributions
          restrictedContributionsCount
        }
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false, orderBy: { field: STARGAZERS, direction: DESC }) {
          totalCount
          nodes {
            stargazerCount
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  `;

  const baseData = await graphql(baseQuery, { login: username });
  const user = baseData.user;
  if (!user) throw new Error(`User ${username} not found`);

  let totalStars = user.repositories.nodes.reduce(
    (sum, repo) => sum + repo.stargazerCount,
    0,
  );
  let hasNextPage = user.repositories.pageInfo.hasNextPage;
  let cursor = user.repositories.pageInfo.endCursor;

  while (hasNextPage) {
    const pageQuery = `
      query($login: String!, $cursor: String!) {
        user(login: $login) {
          repositories(first: 100, after: $cursor, ownerAffiliations: OWNER, isFork: false) {
            nodes { stargazerCount }
            pageInfo { hasNextPage endCursor }
          }
        }
      }
    `;
    const pageData = await graphql(pageQuery, { login: username, cursor });
    const repos = pageData.user.repositories;
    totalStars += repos.nodes.reduce((sum, r) => sum + r.stargazerCount, 0);
    hasNextPage = repos.pageInfo.hasNextPage;
    cursor = repos.pageInfo.endCursor;
  }

  const years = [...user.contributionsCollection.contributionYears].sort(
    (a, b) => a - b,
  );

  const dayMap = new Map();
  let totalContributions = 0;

  for (const year of years) {
    const from = `${year}-01-01T00:00:00Z`;
    const to = `${year}-12-31T23:59:59Z`;
    const yearQuery = `
      query($login: String!, $from: DateTime!, $to: DateTime!) {
        user(login: $login) {
          contributionsCollection(from: $from, to: $to) {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
        }
      }
    `;
    const yearData = await graphql(yearQuery, { login: username, from, to });
    const calendar =
      yearData.user.contributionsCollection.contributionCalendar;
    totalContributions += calendar.totalContributions;
    for (const week of calendar.weeks) {
      for (const day of week.contributionDays) {
        dayMap.set(day.date, day.contributionCount);
      }
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const sortedDates = [...dayMap.keys()]
    .filter((d) => d <= today)
    .sort();

  let longestStreak = 0;
  let longestStart = "";
  let longestEnd = "";
  let run = 0;
  let runStart = "";

  for (const date of sortedDates) {
    if ((dayMap.get(date) || 0) > 0) {
      if (run === 0) runStart = date;
      run += 1;
      if (run > longestStreak) {
        longestStreak = run;
        longestStart = runStart;
        longestEnd = date;
      }
    } else {
      run = 0;
    }
  }

  // Current streak: count backwards from today (or yesterday if today has 0 so far)
  let currentStreak = 0;
  let currentStart = "";
  let currentEnd = "";
  let idx = sortedDates.length - 1;
  if (idx >= 0 && sortedDates[idx] === today && (dayMap.get(today) || 0) === 0) {
    idx -= 1;
  }
  while (idx >= 0 && (dayMap.get(sortedDates[idx]) || 0) > 0) {
    if (currentStreak === 0) currentEnd = sortedDates[idx];
    currentStart = sortedDates[idx];
    currentStreak += 1;
    idx -= 1;
  }

  const firstContributionDate =
    sortedDates.find((d) => (dayMap.get(d) || 0) > 0) ||
    user.createdAt.slice(0, 10);

  return {
    name: user.name || username,
    totalStars,
    commitsThisYear:
      user.contributionsCollection.totalCommitContributions +
      user.contributionsCollection.restrictedContributionsCount,
    totalPRs: user.pullRequests.totalCount,
    totalIssues: user.issues.totalCount,
    publicRepos: user.repositories.totalCount,
    contributedTo: user.repositoriesContributedTo.totalCount,
    totalContributions,
    firstContributionDate,
    currentStreak,
    currentStart,
    currentEnd,
    longestStreak,
    longestStart,
    longestEnd,
  };
}

function fmtNum(n) {
  return Number(n).toLocaleString("en-US");
}

function fmtDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function fmtRange(start, end) {
  if (!start || !end) return "—";
  if (start === end) return fmtDate(start);
  const s = fmtDate(start);
  const e = fmtDate(end);
  return `${s.replace(/, \d{4}$/, "")} – ${e}`;
}

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const THEMES = {
  dark: {
    border: "#30363d",
    title: "#58a6ff",
    text: "#e6edf3",
    muted: "#8b949e",
    accent: "#58a6ff",
    ring: "#3fb950",
    divider: "#30363d",
  },
  light: {
    border: "#d0d7de",
    title: "#0969da",
    text: "#1f2328",
    muted: "#656d76",
    accent: "#0969da",
    ring: "#1a7f37",
    divider: "#d0d7de",
  },
};

function renderStatsSvg(stats, themeName) {
  const t = THEMES[themeName];
  const rows = [
    ["Total Stars Earned", fmtNum(stats.totalStars)],
    ["Commits (Last Year)", fmtNum(stats.commitsThisYear)],
    ["Total PRs", fmtNum(stats.totalPRs)],
    ["Total Issues", fmtNum(stats.totalIssues)],
    ["Public Repositories", fmtNum(stats.publicRepos)],
  ];

  const rowsSvg = rows
    .map(
      ([label, val], i) => `
    <g transform="translate(24, ${58 + i * 24})">
      <text x="0" y="0" class="label">${esc(label)}</text>
      <text x="342" y="0" text-anchor="end" class="value">${esc(val)}</text>
    </g>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="390" height="185" viewBox="0 0 390 185" role="img" aria-label="${esc(stats.name)}'s GitHub Stats">
  <style>
    .title { font: 600 15px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: ${t.title}; }
    .label { font: 400 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: ${t.muted}; }
    .value { font: 600 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: ${t.text}; }
  </style>
  <rect x="0.5" y="0.5" width="389" height="184" rx="8" fill="none" stroke="${t.border}" />
  <text x="24" y="32" class="title">${esc(stats.name)}'s GitHub Stats</text>
  ${rowsSvg}
</svg>
`;
}

function renderStreakSvg(stats, themeName) {
  const t = THEMES[themeName];
  const totalRange = `${fmtDate(stats.firstContributionDate)} – Present`;
  const currentRange =
    stats.currentStreak > 0
      ? fmtRange(stats.currentStart, stats.currentEnd)
      : "No active streak";
  const longestRange =
    stats.longestStreak > 0
      ? fmtRange(stats.longestStart, stats.longestEnd)
      : "—";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="185" viewBox="0 0 440 185" role="img" aria-label="${esc(stats.name)}'s GitHub Streak">
  <style>
    .num { font: 700 26px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: ${t.text}; }
    .num-accent { font: 700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: ${t.ring}; }
    .heading { font: 600 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: ${t.text}; }
    .sub { font: 400 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: ${t.muted}; }
  </style>
  <rect x="0.5" y="0.5" width="439" height="184" rx="8" fill="none" stroke="${t.border}" />

  <!-- Total Contributions -->
  <g transform="translate(73, 0)">
    <text x="0" y="76" text-anchor="middle" class="num">${esc(fmtNum(stats.totalContributions))}</text>
    <text x="0" y="106" text-anchor="middle" class="heading">Total Contributions</text>
    <text x="0" y="126" text-anchor="middle" class="sub">${esc(totalRange)}</text>
  </g>

  <line x1="147" y1="30" x2="147" y2="155" stroke="${t.divider}" stroke-width="1" />

  <!-- Current Streak -->
  <g transform="translate(220, 0)">
    <circle cx="0" cy="66" r="34" fill="none" stroke="${t.ring}" stroke-width="3.5" />
    <text x="0" y="75" text-anchor="middle" class="num-accent">${esc(fmtNum(stats.currentStreak))}</text>
    <text x="0" y="122" text-anchor="middle" class="heading">Current Streak</text>
    <text x="0" y="142" text-anchor="middle" class="sub">${esc(currentRange)}</text>
  </g>

  <line x1="293" y1="30" x2="293" y2="155" stroke="${t.divider}" stroke-width="1" />

  <!-- Longest Streak -->
  <g transform="translate(367, 0)">
    <text x="0" y="76" text-anchor="middle" class="num">${esc(fmtNum(stats.longestStreak))}</text>
    <text x="0" y="106" text-anchor="middle" class="heading">Longest Streak</text>
    <text x="0" y="126" text-anchor="middle" class="sub">${esc(longestRange)}</text>
  </g>
</svg>
`;
}

function writeSvg(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, "utf8");
}

async function main() {
  let stats;
  if (process.argv.includes("--dry-run")) {
    stats = {
      name: "Abdelmoudjib",
      totalStars: 42,
      commitsThisYear: 480,
      totalPRs: 28,
      totalIssues: 14,
      publicRepos: 24,
      contributedTo: 12,
      totalContributions: 1250,
      firstContributionDate: "2023-09-12",
      currentStreak: 14,
      currentStart: "2026-12-03",
      currentEnd: "2026-12-16",
      longestStreak: 31,
      longestStart: "2026-07-01",
      longestEnd: "2026-07-31",
    };
  } else {
    if (!TOKEN) {
      throw new Error("GITHUB_TOKEN environment variable is required");
    }
    stats = await fetchStats(USERNAME);
  }

  writeSvg("assets/github-stats-dark.svg", renderStatsSvg(stats, "dark"));
  writeSvg("assets/github-stats-light.svg", renderStatsSvg(stats, "light"));
  writeSvg("assets/github-streak-dark.svg", renderStreakSvg(stats, "dark"));
  writeSvg("assets/github-streak-light.svg", renderStreakSvg(stats, "light"));

  console.log("Generated 4 SVG cards for", USERNAME);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
