import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1734,
  slug: "decode-xored-permutation",
  title: "Decode XORed Permutation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/decode-xored-permutation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
