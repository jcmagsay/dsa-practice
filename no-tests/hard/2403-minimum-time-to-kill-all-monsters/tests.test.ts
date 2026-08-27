import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2403,
  slug: "minimum-time-to-kill-all-monsters",
  title: "Minimum Time to Kill All Monsters",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-time-to-kill-all-monsters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
