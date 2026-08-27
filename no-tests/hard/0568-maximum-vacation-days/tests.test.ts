import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 568,
  slug: "maximum-vacation-days",
  title: "Maximum Vacation Days",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-vacation-days/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
