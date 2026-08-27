import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 557,
  slug: "reverse-words-in-a-string-iii",
  title: "Reverse Words in a String III",
  difficulty: "easy",
  url: "https://leetcode.com/problems/reverse-words-in-a-string-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
