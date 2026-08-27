import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2245,
  slug: "maximum-trailing-zeros-in-a-cornered-path",
  title: "Maximum Trailing Zeros in a Cornered Path",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
