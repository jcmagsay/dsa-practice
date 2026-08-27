import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2404,
  slug: "most-frequent-even-element",
  title: "Most Frequent Even Element",
  difficulty: "easy",
  url: "https://leetcode.com/problems/most-frequent-even-element/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
