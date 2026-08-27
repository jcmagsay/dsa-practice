import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1893,
  slug: "check-if-all-the-integers-in-a-range-are-covered",
  title: "Check if All the Integers in a Range Are Covered",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
