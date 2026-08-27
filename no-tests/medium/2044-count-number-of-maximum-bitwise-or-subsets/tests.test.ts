import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2044,
  slug: "count-number-of-maximum-bitwise-or-subsets",
  title: "Count Number of Maximum Bitwise-OR Subsets",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
