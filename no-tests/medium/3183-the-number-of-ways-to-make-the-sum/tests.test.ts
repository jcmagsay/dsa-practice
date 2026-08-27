import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3183,
  slug: "the-number-of-ways-to-make-the-sum",
  title: "The Number of Ways to Make the Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/the-number-of-ways-to-make-the-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
