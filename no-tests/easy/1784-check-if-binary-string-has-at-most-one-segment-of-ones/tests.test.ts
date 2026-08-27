import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1784,
  slug: "check-if-binary-string-has-at-most-one-segment-of-ones",
  title: "Check if Binary String Has at Most One Segment of Ones",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
