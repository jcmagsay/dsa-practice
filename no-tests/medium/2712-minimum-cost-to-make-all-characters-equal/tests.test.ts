import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2712,
  slug: "minimum-cost-to-make-all-characters-equal",
  title: "Minimum Cost to Make All Characters Equal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
