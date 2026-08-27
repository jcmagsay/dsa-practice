import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2997,
  slug: "minimum-number-of-operations-to-make-array-xor-equal-to-k",
  title: "Minimum Number of Operations to Make Array XOR Equal to K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-make-array-xor-equal-to-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
