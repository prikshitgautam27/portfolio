import { createLimiter, anySuccess, attemptsNeeded, chanceOfAI } from "./demos";
import { PROJECTS, ROLES, SKILLS } from "../data/profile";

const burst = (l, t, n) => Array.from({ length: n }, () => l.allow(t)).filter(Boolean).length;

test("every limiter stops a burst at the limit", () => {
  ["token", "fixed", "sliding"].forEach((k) => expect(burst(createLimiter(k), 0, 25)).toBe(10));
});
test("token bucket refills steadily", () => {
  const l = createLimiter("token"); burst(l, 0, 10);
  expect(burst(l, 3, 10)).toBe(3);
});
test("fixed window lets double through at the boundary, sliding window does not", () => {
  const f = createLimiter("fixed"), s = createLimiter("sliding");
  expect(burst(f, 9.9, 10) + burst(f, 10, 10)).toBe(20);
  expect(burst(s, 9.9, 10) + burst(s, 10, 10)).toBe(10);
});
test("attempts needed is the smallest n that reaches the target", () => {
  [[0.159, 0.9], [0.5, 0.5], [0.05, 0.99]].forEach(([p, t]) => {
    const n = attemptsNeeded(p, t);
    expect(anySuccess(p, n)).toBeGreaterThanOrEqual(t - 1e-9);
    if (n > 1) expect(anySuccess(p, n - 1)).toBeLessThan(t);
  });
});
test("word evidence", () => {
  expect(chanceOfAI([])).toBe(0.5);
  expect(chanceOfAI([["imagine", 0.39, 0.02]])).toBeCloseTo(0.951, 3);
});
test("every role and most skills lead to a project", () => {
  ROLES.forEach((r) => expect(PROJECTS.some((p) => p.roles.includes(r.id))).toBe(true));
  PROJECTS.forEach((p) => expect(p.links.length).toBeGreaterThan(0));
  expect(SKILLS.flatMap(([, s]) => s).filter((s) => PROJECTS.some((p) => p.stack.includes(s))).length).toBeGreaterThan(12);
});
