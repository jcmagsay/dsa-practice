import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2999,
  slug: "count-the-number-of-powerful-integers",
  title: "Count the Number of Powerful Integers",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-the-number-of-powerful-integers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
