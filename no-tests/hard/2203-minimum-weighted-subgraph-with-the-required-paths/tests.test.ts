import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2203,
  slug: "minimum-weighted-subgraph-with-the-required-paths",
  title: "Minimum Weighted Subgraph With the Required Paths",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
