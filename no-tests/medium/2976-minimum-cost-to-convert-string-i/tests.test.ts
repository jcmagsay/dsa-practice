import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2976,
  slug: "minimum-cost-to-convert-string-i",
  title: "Minimum Cost to Convert String I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-to-convert-string-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
