import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1449,
  slug: "form-largest-integer-with-digits-that-add-up-to-target",
  title: "Form Largest Integer With Digits That Add up to Target",
  difficulty: "hard",
  url: "https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
