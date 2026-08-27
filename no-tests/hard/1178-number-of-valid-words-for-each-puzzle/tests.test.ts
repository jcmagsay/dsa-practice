import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1178,
  slug: "number-of-valid-words-for-each-puzzle",
  title: "Number of Valid Words for Each Puzzle",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
