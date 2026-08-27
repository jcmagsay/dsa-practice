import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2005,
  slug: "subtree-removal-game-with-fibonacci-tree",
  title: "Subtree Removal Game with Fibonacci Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/subtree-removal-game-with-fibonacci-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
