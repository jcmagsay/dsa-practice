import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 999,
  slug: "available-captures-for-rook",
  title: "Available Captures for Rook",
  difficulty: "easy",
  url: "https://leetcode.com/problems/available-captures-for-rook/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
