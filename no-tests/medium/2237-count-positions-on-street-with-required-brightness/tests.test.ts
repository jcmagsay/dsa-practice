import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2237,
  slug: "count-positions-on-street-with-required-brightness",
  title: "Count Positions on Street With Required Brightness",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-positions-on-street-with-required-brightness/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
