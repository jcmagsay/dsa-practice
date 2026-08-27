import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 287,
  slug: "find-the-duplicate-number",
  title: "Find the Duplicate Number",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-duplicate-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
