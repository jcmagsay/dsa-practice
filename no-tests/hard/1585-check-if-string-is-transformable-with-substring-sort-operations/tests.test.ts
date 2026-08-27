import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1585,
  slug: "check-if-string-is-transformable-with-substring-sort-operations",
  title: "Check If String Is Transformable With Substring Sort Operations",
  difficulty: "hard",
  url: "https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
