import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1553,
  slug: "minimum-number-of-days-to-eat-n-oranges",
  title: "Minimum Number of Days to Eat N Oranges",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
