import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 931,
  slug: "minimum-falling-path-sum",
  title: "Minimum Falling Path Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-falling-path-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
