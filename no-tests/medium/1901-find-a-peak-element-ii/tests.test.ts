import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1901,
  slug: "find-a-peak-element-ii",
  title: "Find a Peak Element II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-a-peak-element-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
