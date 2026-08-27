import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2606,
  slug: "find-the-substring-with-maximum-cost",
  title: "Find the Substring With Maximum Cost",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-substring-with-maximum-cost/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
