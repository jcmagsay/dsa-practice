import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2733,
  slug: "neither-minimum-nor-maximum",
  title: "Neither Minimum nor Maximum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/neither-minimum-nor-maximum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
