import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 636,
  slug: "exclusive-time-of-functions",
  title: "Exclusive Time of Functions",
  difficulty: "medium",
  url: "https://leetcode.com/problems/exclusive-time-of-functions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
