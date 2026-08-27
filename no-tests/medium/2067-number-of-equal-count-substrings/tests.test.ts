import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2067,
  slug: "number-of-equal-count-substrings",
  title: "Number of Equal Count Substrings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-equal-count-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
