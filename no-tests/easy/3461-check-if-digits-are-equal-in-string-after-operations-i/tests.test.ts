import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3461,
  slug: "check-if-digits-are-equal-in-string-after-operations-i",
  title: "Check If Digits Are Equal in String After Operations I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
