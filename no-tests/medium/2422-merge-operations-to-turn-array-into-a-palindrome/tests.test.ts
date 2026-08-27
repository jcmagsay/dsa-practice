import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2422,
  slug: "merge-operations-to-turn-array-into-a-palindrome",
  title: "Merge Operations to Turn Array Into a Palindrome",
  difficulty: "medium",
  url: "https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
