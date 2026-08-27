import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 421,
  slug: "maximum-xor-of-two-numbers-in-an-array",
  title: "Maximum XOR of Two Numbers in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
