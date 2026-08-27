import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2190,
  slug: "most-frequent-number-following-key-in-an-array",
  title: "Most Frequent Number Following Key In an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
