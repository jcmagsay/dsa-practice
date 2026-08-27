import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2832,
  slug: "maximal-range-that-each-element-is-maximum-in-it",
  title: "Maximal Range That Each Element Is Maximum in It",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
