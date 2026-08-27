import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3403,
  slug: "find-the-lexicographically-largest-string-from-the-box-i",
  title: "Find the Lexicographically Largest String From the Box I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
