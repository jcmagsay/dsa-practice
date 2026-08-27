import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1787,
  slug: "make-the-xor-of-all-segments-equal-to-zero",
  title: "Make the XOR of All Segments Equal to Zero",
  difficulty: "hard",
  url: "https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
