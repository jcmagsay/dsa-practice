import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2340,
  slug: "minimum-adjacent-swaps-to-make-a-valid-array",
  title: "Minimum Adjacent Swaps to Make a Valid Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-adjacent-swaps-to-make-a-valid-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
