import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2080,
  slug: "range-frequency-queries",
  title: "Range Frequency Queries",
  difficulty: "medium",
  url: "https://leetcode.com/problems/range-frequency-queries/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
