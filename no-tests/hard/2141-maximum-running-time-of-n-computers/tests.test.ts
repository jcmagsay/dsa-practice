import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2141,
  slug: "maximum-running-time-of-n-computers",
  title: "Maximum Running Time of N Computers",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-running-time-of-n-computers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
