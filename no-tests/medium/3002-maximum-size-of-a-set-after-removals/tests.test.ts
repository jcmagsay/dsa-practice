import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3002,
  slug: "maximum-size-of-a-set-after-removals",
  title: "Maximum Size of a Set After Removals",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-size-of-a-set-after-removals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
