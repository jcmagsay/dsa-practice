import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1989,
  slug: "maximum-number-of-people-that-can-be-caught-in-tag",
  title: "Maximum Number of People That Can Be Caught in Tag",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
