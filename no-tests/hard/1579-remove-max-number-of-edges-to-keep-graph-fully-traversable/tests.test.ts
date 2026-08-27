import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1579,
  slug: "remove-max-number-of-edges-to-keep-graph-fully-traversable",
  title: "Remove Max Number of Edges to Keep Graph Fully Traversable",
  difficulty: "hard",
  url: "https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
