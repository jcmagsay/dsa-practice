import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1578,
  slug: "minimum-time-to-make-rope-colorful",
  title: "Minimum Time to Make Rope Colorful",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-time-to-make-rope-colorful/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
