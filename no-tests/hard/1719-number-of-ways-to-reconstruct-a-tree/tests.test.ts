import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1719,
  slug: "number-of-ways-to-reconstruct-a-tree",
  title: "Number Of Ways To Reconstruct A Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
