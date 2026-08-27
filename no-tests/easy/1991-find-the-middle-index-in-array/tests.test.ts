import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1991,
  slug: "find-the-middle-index-in-array",
  title: "Find the Middle Index in Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-middle-index-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
