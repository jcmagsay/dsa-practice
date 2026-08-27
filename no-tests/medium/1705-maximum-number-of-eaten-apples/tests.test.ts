import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1705,
  slug: "maximum-number-of-eaten-apples",
  title: "Maximum Number of Eaten Apples",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-eaten-apples/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
