import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 451,
  slug: "sort-characters-by-frequency",
  title: "Sort Characters By Frequency",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sort-characters-by-frequency/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
