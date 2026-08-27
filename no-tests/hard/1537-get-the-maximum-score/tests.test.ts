import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1537,
  slug: "get-the-maximum-score",
  title: "Get the Maximum Score",
  difficulty: "hard",
  url: "https://leetcode.com/problems/get-the-maximum-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
