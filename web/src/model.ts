import { Decimal } from "decimal.js";
export const labels = ["Reach", "Impact", "Confidence", "Effort"];
export type Idea = {
  key: string;
  title: string;
  area: string;
  inputs: string[];
};
export function score(inputs: string[]) {
  if (inputs.length !== 4 || inputs.some((s) => !s.trim())) return null;
  const [r, i, c, e] = inputs.map(Number);
  if (
    ![r, i, c, e].every(Number.isFinite) ||
    !Number.isInteger(r) ||
    r < 0 ||
    !Number.isInteger(i) ||
    i < 1 ||
    i > 5 ||
    c < 0 ||
    c > 100 ||
    e <= 0
  )
    return null;
  const result = new Decimal(r)
    .times(i)
    .times(c)
    .div(100)
    .div(e)
    .toDecimalPlaces(2, Decimal.ROUND_HALF_UP)
    .toNumber();
  return Number.isFinite(result) ? result : null;
}
export function ranked(ideas: Idea[]) {
  return ideas
    .map((idea) => ({ ...idea, value: score(idea.inputs) }))
    .sort(
      (a, b) => (b.value ?? -1) - (a.value ?? -1) || a.key.localeCompare(b.key),
    )
    .map((idea, index, rows) => ({
      ...idea,
      rank:
        idea.value === null
          ? null
          : rows.findIndex((row) => row.value === idea.value) + 1,
    }));
}
export function matches(
  idea: Idea,
  query: string,
  area: string,
  status: string,
) {
  return (
    (idea.title + " " + idea.key)
      .toLowerCase()
      .includes(query.trim().toLowerCase()) &&
    (!area || idea.area === area) &&
    (!status ||
      status === (score(idea.inputs) === null ? "Unscored" : "Scored"))
  );
}
export async function checkHealth() {
  try {
    const res = await fetch("/api/health", {
      signal: AbortSignal.timeout(3500),
      cache: "no-store",
    });
    return res.status === 200 && (await res.json()).status === "ok";
  } catch {
    return false;
  }
}
export const sample: Idea[] = [
  ["Bulk customer imports", "Integrations", 250, 4, 80, 3],
  ["Single sign-on with SAML", "Security", 150, 4, 80, 2],
  ["Custom dashboard widgets", "Analytics", 120, 3, 100, 2],
  ["Scheduled PDF reports", "Analytics", 100, 3, 75, 1.5],
  ["Slack notifications", "Integrations", 80, 3, 90, 2],
  ["Role-based access controls", "Security", 60, 4, 80, 2],
  ["Guided workspace setup", "Experience", 100, 2, 90, 2.5],
  ["Keyboard shortcuts", "Experience", 90, 1, 80, 1.5],
  ["Shareable report links", "Analytics", 40, 2, 90, 2],
  ["Webhook delivery logs", "Integrations"],
  ["Session timeout controls", "Security"],
  ["Personalized home view", "Experience"],
].map(([title, area, ...values], i) => ({
  title: String(title),
  area: String(area),
  key: "IDEA-" + (101 + i),
  inputs: values.length ? values.map(String) : ["", "", "", ""],
}));
