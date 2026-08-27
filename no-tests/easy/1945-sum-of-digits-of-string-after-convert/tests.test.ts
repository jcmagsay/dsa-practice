import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1945,
  slug: "sum-of-digits-of-string-after-convert",
  title: "Sum of Digits of String After Convert",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-digits-of-string-after-convert/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
