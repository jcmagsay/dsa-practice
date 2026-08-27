import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2148,
  slug: "count-elements-with-strictly-smaller-and-greater-elements",
  title: "Count Elements With Strictly Smaller and Greater Elements",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-elements-with-strictly-smaller-and-greater-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
