import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2114,
  slug: "maximum-number-of-words-found-in-sentences",
  title: "Maximum Number of Words Found in Sentences",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
