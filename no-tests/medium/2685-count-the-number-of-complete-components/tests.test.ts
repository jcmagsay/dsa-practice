import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2685,
  slug: "count-the-number-of-complete-components",
  title: "Count the Number of Complete Components",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-the-number-of-complete-components/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
