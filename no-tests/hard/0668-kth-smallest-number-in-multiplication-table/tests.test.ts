import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 668,
  slug: "kth-smallest-number-in-multiplication-table",
  title: "Kth Smallest Number in Multiplication Table",
  difficulty: "hard",
  url: "https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
