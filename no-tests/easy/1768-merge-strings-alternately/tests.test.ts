import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1768,
  slug: "merge-strings-alternately",
  title: "Merge Strings Alternately",
  difficulty: "easy",
  url: "https://leetcode.com/problems/merge-strings-alternately/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
