import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2579,
  slug: "count-total-number-of-colored-cells",
  title: "Count Total Number of Colored Cells",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-total-number-of-colored-cells/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
