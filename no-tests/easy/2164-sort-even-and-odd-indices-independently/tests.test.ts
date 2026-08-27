import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2164,
  slug: "sort-even-and-odd-indices-independently",
  title: "Sort Even and Odd Indices Independently",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sort-even-and-odd-indices-independently/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
