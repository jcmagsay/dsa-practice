import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2479,
  slug: "maximum-xor-of-two-non-overlapping-subtrees",
  title: "Maximum XOR of Two Non-Overlapping Subtrees",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-xor-of-two-non-overlapping-subtrees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
