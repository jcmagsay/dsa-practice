import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 508,
  slug: "most-frequent-subtree-sum",
  title: "Most Frequent Subtree Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/most-frequent-subtree-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
