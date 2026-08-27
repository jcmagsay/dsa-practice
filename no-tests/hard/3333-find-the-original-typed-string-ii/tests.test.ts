import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3333,
  slug: "find-the-original-typed-string-ii",
  title: "Find the Original Typed String II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-original-typed-string-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
