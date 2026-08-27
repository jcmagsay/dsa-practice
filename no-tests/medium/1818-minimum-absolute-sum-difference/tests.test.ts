import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1818,
  slug: "minimum-absolute-sum-difference",
  title: "Minimum Absolute Sum Difference",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-absolute-sum-difference/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
