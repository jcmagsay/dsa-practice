import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 725,
  slug: "split-linked-list-in-parts",
  title: "Split Linked List in Parts",
  difficulty: "medium",
  url: "https://leetcode.com/problems/split-linked-list-in-parts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
