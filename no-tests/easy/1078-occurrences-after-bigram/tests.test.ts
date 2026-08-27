import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1078,
  slug: "occurrences-after-bigram",
  title: "Occurrences After Bigram",
  difficulty: "easy",
  url: "https://leetcode.com/problems/occurrences-after-bigram/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
