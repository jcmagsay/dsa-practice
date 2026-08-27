import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 959,
  slug: "regions-cut-by-slashes",
  title: "Regions Cut By Slashes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/regions-cut-by-slashes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
