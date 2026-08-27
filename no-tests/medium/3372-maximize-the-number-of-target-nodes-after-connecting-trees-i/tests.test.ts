import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3372,
  slug: "maximize-the-number-of-target-nodes-after-connecting-trees-i",
  title: "Maximize the Number of Target Nodes After Connecting Trees I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
