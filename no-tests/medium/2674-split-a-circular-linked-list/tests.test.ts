import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2674,
  slug: "split-a-circular-linked-list",
  title: "Split a Circular Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/split-a-circular-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
