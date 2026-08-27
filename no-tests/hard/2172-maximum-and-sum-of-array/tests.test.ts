import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2172,
  slug: "maximum-and-sum-of-array",
  title: "Maximum AND Sum of Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-and-sum-of-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
