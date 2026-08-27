import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1289,
  slug: "minimum-falling-path-sum-ii",
  title: "Minimum Falling Path Sum II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-falling-path-sum-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
