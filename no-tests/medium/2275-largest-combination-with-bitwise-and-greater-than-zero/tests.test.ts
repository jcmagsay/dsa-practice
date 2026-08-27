import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2275,
  slug: "largest-combination-with-bitwise-and-greater-than-zero",
  title: "Largest Combination With Bitwise AND Greater Than Zero",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
