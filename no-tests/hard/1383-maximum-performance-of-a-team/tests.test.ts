import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1383,
  slug: "maximum-performance-of-a-team",
  title: "Maximum Performance of a Team",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-performance-of-a-team/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
