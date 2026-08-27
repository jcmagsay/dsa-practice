import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3335,
  slug: "total-characters-in-string-after-transformations-i",
  title: "Total Characters in String After Transformations I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/total-characters-in-string-after-transformations-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
