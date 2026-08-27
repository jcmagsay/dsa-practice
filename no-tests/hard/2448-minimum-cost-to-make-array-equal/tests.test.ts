import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2448,
  slug: "minimum-cost-to-make-array-equal",
  title: "Minimum Cost to Make Array Equal",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-cost-to-make-array-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
