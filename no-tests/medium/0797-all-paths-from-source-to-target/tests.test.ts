import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 797,
  slug: "all-paths-from-source-to-target",
  title: "All Paths From Source to Target",
  difficulty: "medium",
  url: "https://leetcode.com/problems/all-paths-from-source-to-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
