import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1865,
  slug: "finding-pairs-with-a-certain-sum",
  title: "Finding Pairs With a Certain Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/finding-pairs-with-a-certain-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
