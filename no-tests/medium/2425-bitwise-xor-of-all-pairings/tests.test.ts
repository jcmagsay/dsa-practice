import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2425,
  slug: "bitwise-xor-of-all-pairings",
  title: "Bitwise XOR of All Pairings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/bitwise-xor-of-all-pairings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
