import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1779,
  slug: "find-nearest-point-that-has-the-same-x-or-y-coordinate",
  title: "Find Nearest Point That Has the Same X or Y Coordinate",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-nearest-point-that-has-the-same-x-or-y-coordinate/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
