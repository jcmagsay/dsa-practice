import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2493,
  slug: "divide-nodes-into-the-maximum-number-of-groups",
  title: "Divide Nodes Into the Maximum Number of Groups",
  difficulty: "hard",
  url: "https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
