import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1658,
  slug: "minimum-operations-to-reduce-x-to-zero",
  title: "Minimum Operations to Reduce X to Zero",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
