import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3373,
  slug: "maximize-the-number-of-target-nodes-after-connecting-trees-ii",
  title: "Maximize the Number of Target Nodes After Connecting Trees II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
