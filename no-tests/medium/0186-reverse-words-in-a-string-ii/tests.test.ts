import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 186,
  slug: "reverse-words-in-a-string-ii",
  title: "Reverse Words in a String II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reverse-words-in-a-string-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
