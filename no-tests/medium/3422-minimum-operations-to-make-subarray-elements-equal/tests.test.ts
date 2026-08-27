import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3422,
  slug: "minimum-operations-to-make-subarray-elements-equal",
  title: "Minimum Operations to Make Subarray Elements Equal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-make-subarray-elements-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
