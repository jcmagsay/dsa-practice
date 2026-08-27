import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1961,
  slug: "check-if-string-is-a-prefix-of-array",
  title: "Check If String Is a Prefix of Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
