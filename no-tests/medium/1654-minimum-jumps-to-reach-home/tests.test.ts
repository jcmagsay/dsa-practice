import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1654,
  slug: "minimum-jumps-to-reach-home",
  title: "Minimum Jumps to Reach Home",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-jumps-to-reach-home/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
