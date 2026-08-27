import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2948,
  slug: "make-lexicographically-smallest-array-by-swapping-elements",
  title: "Make Lexicographically Smallest Array by Swapping Elements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
