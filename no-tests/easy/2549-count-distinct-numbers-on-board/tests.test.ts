import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2549,
  slug: "count-distinct-numbers-on-board",
  title: "Count Distinct Numbers on Board",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-distinct-numbers-on-board/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
