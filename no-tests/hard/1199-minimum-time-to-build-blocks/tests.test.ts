import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1199,
  slug: "minimum-time-to-build-blocks",
  title: "Minimum Time to Build Blocks",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-time-to-build-blocks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
