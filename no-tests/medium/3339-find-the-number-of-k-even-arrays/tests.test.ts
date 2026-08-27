import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3339,
  slug: "find-the-number-of-k-even-arrays",
  title: "Find the Number of K-Even Arrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-number-of-k-even-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
