import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 25,
  slug: "reverse-nodes-in-k-group",
  title: "Reverse Nodes in k-Group",
  difficulty: "hard",
  url: "https://leetcode.com/problems/reverse-nodes-in-k-group/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
