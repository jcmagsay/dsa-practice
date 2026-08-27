import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1738,
  slug: "find-kth-largest-xor-coordinate-value",
  title: "Find Kth Largest XOR Coordinate Value",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
