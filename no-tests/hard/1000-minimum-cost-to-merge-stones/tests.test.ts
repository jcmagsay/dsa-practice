import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1000,
  slug: "minimum-cost-to-merge-stones",
  title: "Minimum Cost to Merge Stones",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-cost-to-merge-stones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
