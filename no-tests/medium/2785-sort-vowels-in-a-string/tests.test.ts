import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2785,
  slug: "sort-vowels-in-a-string",
  title: "Sort Vowels in a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sort-vowels-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
