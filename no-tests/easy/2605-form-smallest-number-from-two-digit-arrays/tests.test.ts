import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2605,
  slug: "form-smallest-number-from-two-digit-arrays",
  title: "Form Smallest Number From Two Digit Arrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
