import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2224,
  slug: "minimum-number-of-operations-to-convert-time",
  title: "Minimum Number of Operations to Convert Time",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
