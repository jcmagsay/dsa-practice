import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2054,
  slug: "two-best-non-overlapping-events",
  title: "Two Best Non-Overlapping Events",
  difficulty: "medium",
  url: "https://leetcode.com/problems/two-best-non-overlapping-events/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
