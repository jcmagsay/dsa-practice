import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1430,
  slug: "check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree",
  title:
    "Check If a String Is a Valid Sequence from Root to Leaves Path in a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
