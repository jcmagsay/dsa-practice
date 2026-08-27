import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1889,
  slug: "minimum-space-wasted-from-packaging",
  title: "Minimum Space Wasted From Packaging",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-space-wasted-from-packaging/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
