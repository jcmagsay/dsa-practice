import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2598,
  slug: "smallest-missing-non-negative-integer-after-operations",
  title: "Smallest Missing Non-negative Integer After Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-missing-non-negative-integer-after-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
