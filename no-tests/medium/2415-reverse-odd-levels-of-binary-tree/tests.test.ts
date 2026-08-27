import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2415,
  slug: "reverse-odd-levels-of-binary-tree",
  title: "Reverse Odd Levels of Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reverse-odd-levels-of-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
