import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2016,
  slug: "maximum-difference-between-increasing-elements",
  title: "Maximum Difference Between Increasing Elements",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-difference-between-increasing-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
