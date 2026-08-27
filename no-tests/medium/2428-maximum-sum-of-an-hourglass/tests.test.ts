import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2428,
  slug: "maximum-sum-of-an-hourglass",
  title: "Maximum Sum of an Hourglass",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-sum-of-an-hourglass/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
