import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3215,
  slug: "count-triplets-with-even-xor-set-bits-ii",
  title: "Count Triplets with Even XOR Set Bits II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
