import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1999,
  slug: "smallest-greater-multiple-made-of-two-digits",
  title: "Smallest Greater Multiple Made of Two Digits",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-greater-multiple-made-of-two-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
