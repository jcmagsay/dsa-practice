import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3330,
  slug: "find-the-original-typed-string-i",
  title: "Find the Original Typed String I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-original-typed-string-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
