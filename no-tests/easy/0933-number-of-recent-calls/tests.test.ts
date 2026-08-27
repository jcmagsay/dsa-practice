import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 933,
  slug: "number-of-recent-calls",
  title: "Number of Recent Calls",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-recent-calls/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
