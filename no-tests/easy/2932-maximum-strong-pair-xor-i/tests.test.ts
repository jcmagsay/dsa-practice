import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2932,
  slug: "maximum-strong-pair-xor-i",
  title: "Maximum Strong Pair XOR I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-strong-pair-xor-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
