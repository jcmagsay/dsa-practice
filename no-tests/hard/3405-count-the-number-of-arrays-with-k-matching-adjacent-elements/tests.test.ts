import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3405,
  slug: "count-the-number-of-arrays-with-k-matching-adjacent-elements",
  title: "Count the Number of Arrays with K Matching Adjacent Elements",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
