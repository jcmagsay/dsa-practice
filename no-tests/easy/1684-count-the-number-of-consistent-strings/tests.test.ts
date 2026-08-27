import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1684,
  slug: "count-the-number-of-consistent-strings",
  title: "Count the Number of Consistent Strings",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-the-number-of-consistent-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
