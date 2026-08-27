import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3160,
  slug: "find-the-number-of-distinct-colors-among-the-balls",
  title: "Find the Number of Distinct Colors Among the Balls",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
