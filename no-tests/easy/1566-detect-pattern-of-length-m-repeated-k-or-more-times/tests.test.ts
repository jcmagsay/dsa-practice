import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1566,
  slug: "detect-pattern-of-length-m-repeated-k-or-more-times",
  title: "Detect Pattern of Length M Repeated K or More Times",
  difficulty: "easy",
  url: "https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
