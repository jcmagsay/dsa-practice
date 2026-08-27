import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2600,
  slug: "k-items-with-the-maximum-sum",
  title: "K Items With the Maximum Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/k-items-with-the-maximum-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
