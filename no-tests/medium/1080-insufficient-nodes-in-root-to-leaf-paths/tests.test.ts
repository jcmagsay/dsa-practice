import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1080,
  slug: "insufficient-nodes-in-root-to-leaf-paths",
  title: "Insufficient Nodes in Root to Leaf Paths",
  difficulty: "medium",
  url: "https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
