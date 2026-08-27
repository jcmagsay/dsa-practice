import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1835,
  slug: "find-xor-sum-of-all-pairs-bitwise-and",
  title: "Find XOR Sum of All Pairs Bitwise AND",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
