import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2506,
  slug: "count-pairs-of-similar-strings",
  title: "Count Pairs Of Similar Strings",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-pairs-of-similar-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
