import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1805,
  slug: "number-of-different-integers-in-a-string",
  title: "Number of Different Integers in a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-different-integers-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
