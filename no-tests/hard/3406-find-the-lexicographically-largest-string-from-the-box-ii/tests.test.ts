import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3406,
  slug: "find-the-lexicographically-largest-string-from-the-box-ii",
  title: "Find the Lexicographically Largest String From the Box II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
