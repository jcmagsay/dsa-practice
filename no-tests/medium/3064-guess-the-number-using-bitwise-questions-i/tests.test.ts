import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3064,
  slug: "guess-the-number-using-bitwise-questions-i",
  title: "Guess the Number Using Bitwise Questions I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
