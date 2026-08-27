import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3313,
  slug: "find-the-last-marked-nodes-in-tree",
  title: "Find the Last Marked Nodes in Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-last-marked-nodes-in-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
