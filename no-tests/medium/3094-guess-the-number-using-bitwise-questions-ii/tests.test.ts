import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3094,
  slug: "guess-the-number-using-bitwise-questions-ii",
  title: "Guess the Number Using Bitwise Questions II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
