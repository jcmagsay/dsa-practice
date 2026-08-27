import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 30,
  slug: "substring-with-concatenation-of-all-words",
  title: "Substring with Concatenation of All Words",
  difficulty: "hard",
  url: "https://leetcode.com/problems/substring-with-concatenation-of-all-words/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
