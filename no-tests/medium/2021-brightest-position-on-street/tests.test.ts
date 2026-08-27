import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2021,
  slug: "brightest-position-on-street",
  title: "Brightest Position on Street",
  difficulty: "medium",
  url: "https://leetcode.com/problems/brightest-position-on-street/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
