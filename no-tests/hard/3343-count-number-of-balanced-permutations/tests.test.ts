import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3343,
  slug: "count-number-of-balanced-permutations",
  title: "Count Number of Balanced Permutations",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-number-of-balanced-permutations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
