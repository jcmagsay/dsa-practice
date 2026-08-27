import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1295,
  slug: "find-numbers-with-even-number-of-digits",
  title: "Find Numbers with Even Number of Digits",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-numbers-with-even-number-of-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
