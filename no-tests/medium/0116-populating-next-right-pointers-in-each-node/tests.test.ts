import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 116,
  slug: "populating-next-right-pointers-in-each-node",
  title: "Populating Next Right Pointers in Each Node",
  difficulty: "medium",
  url: "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
