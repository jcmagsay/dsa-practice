import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1879,
  slug: "minimum-xor-sum-of-two-arrays",
  title: "Minimum XOR Sum of Two Arrays",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
