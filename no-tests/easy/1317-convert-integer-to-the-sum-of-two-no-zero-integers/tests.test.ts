import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1317,
  slug: "convert-integer-to-the-sum-of-two-no-zero-integers",
  title: "Convert Integer to the Sum of Two No-Zero Integers",
  difficulty: "easy",
  url: "https://leetcode.com/problems/convert-integer-to-the-sum-of-two-no-zero-integers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
