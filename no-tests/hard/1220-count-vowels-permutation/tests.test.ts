import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1220,
  slug: "count-vowels-permutation",
  title: "Count Vowels Permutation",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-vowels-permutation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
