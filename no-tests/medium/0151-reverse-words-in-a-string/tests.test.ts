import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 151,
  slug: "reverse-words-in-a-string",
  title: "Reverse Words in a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reverse-words-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
