import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2168,
  slug: "unique-substrings-with-equal-digit-frequency",
  title: "Unique Substrings With Equal Digit Frequency",
  difficulty: "medium",
  url: "https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
