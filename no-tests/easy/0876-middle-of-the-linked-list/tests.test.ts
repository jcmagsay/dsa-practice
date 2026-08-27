import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 876,
  slug: "middle-of-the-linked-list",
  title: "Middle of the Linked List",
  difficulty: "easy",
  url: "https://leetcode.com/problems/middle-of-the-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
