import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2703,
  slug: "return-length-of-arguments-passed",
  title: "Return Length of Arguments Passed",
  difficulty: "easy",
  url: "https://leetcode.com/problems/return-length-of-arguments-passed/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
