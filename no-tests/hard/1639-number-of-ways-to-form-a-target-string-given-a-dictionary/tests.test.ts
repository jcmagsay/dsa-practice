import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1639,
  slug: "number-of-ways-to-form-a-target-string-given-a-dictionary",
  title: "Number of Ways to Form a Target String Given a Dictionary",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
