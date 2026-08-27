import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2096,
  slug: "step-by-step-directions-from-a-binary-tree-node-to-another",
  title: "Step-By-Step Directions From a Binary Tree Node to Another",
  difficulty: "medium",
  url: "https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
