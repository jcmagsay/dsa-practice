import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2052,
  slug: "minimum-cost-to-separate-sentence-into-rows",
  title: "Minimum Cost to Separate Sentence Into Rows",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
