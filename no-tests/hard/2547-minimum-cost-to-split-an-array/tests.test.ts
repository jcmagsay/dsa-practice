import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2547,
  slug: "minimum-cost-to-split-an-array",
  title: "Minimum Cost to Split an Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-cost-to-split-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
