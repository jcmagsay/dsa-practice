import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3385,
  slug: "minimum-time-to-break-locks-ii",
  title: "Minimum Time to Break Locks II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-time-to-break-locks-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
