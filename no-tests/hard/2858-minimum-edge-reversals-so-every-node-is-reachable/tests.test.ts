import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2858,
  slug: "minimum-edge-reversals-so-every-node-is-reachable",
  title: "Minimum Edge Reversals So Every Node Is Reachable",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
