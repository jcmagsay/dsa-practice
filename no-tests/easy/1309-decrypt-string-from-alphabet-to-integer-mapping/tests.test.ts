import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1309,
  slug: "decrypt-string-from-alphabet-to-integer-mapping",
  title: "Decrypt String from Alphabet to Integer Mapping",
  difficulty: "easy",
  url: "https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
