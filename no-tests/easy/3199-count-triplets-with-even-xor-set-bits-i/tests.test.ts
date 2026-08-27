import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3199,
  slug: "count-triplets-with-even-xor-set-bits-i",
  title: "Count Triplets with Even XOR Set Bits I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
