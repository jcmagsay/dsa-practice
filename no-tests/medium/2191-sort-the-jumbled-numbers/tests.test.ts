import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2191,
  slug: "sort-the-jumbled-numbers",
  title: "Sort the Jumbled Numbers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sort-the-jumbled-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
