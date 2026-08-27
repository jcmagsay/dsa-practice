import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 693,
  slug: "binary-number-with-alternating-bits",
  title: "Binary Number with Alternating Bits",
  difficulty: "easy",
  url: "https://leetcode.com/problems/binary-number-with-alternating-bits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
