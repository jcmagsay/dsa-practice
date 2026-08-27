import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1520,
  slug: "maximum-number-of-non-overlapping-substrings",
  title: "Maximum Number of Non-Overlapping Substrings",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
