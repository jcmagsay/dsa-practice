import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 381,
  slug: "insert-delete-getrandom-o1-duplicates-allowed",
  title: "Insert Delete GetRandom O(1) - Duplicates allowed",
  difficulty: "hard",
  url: "https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
