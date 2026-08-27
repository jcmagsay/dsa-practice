import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2222,
  slug: "number-of-ways-to-select-buildings",
  title: "Number of Ways to Select Buildings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-ways-to-select-buildings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
