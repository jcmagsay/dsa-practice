import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 902,
  slug: "numbers-at-most-n-given-digit-set",
  title: "Numbers At Most N Given Digit Set",
  difficulty: "hard",
  url: "https://leetcode.com/problems/numbers-at-most-n-given-digit-set/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
