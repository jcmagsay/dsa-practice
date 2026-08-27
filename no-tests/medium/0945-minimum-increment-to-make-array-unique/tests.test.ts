import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 945,
  slug: "minimum-increment-to-make-array-unique",
  title: "Minimum Increment to Make Array Unique",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-increment-to-make-array-unique/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
