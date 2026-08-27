import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1829,
  slug: "maximum-xor-for-each-query",
  title: "Maximum XOR for Each Query",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-xor-for-each-query/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
