import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 857,
  slug: "minimum-cost-to-hire-k-workers",
  title: "Minimum Cost to Hire K Workers",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-cost-to-hire-k-workers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
