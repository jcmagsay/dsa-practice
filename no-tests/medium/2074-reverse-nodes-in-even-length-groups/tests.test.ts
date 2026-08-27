import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2074,
  slug: "reverse-nodes-in-even-length-groups",
  title: "Reverse Nodes in Even Length Groups",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reverse-nodes-in-even-length-groups/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
