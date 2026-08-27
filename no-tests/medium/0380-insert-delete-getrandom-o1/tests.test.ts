import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 380,
  slug: "insert-delete-getrandom-o1",
  title: "Insert Delete GetRandom O(1)",
  difficulty: "medium",
  url: "https://leetcode.com/problems/insert-delete-getrandom-o1/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
