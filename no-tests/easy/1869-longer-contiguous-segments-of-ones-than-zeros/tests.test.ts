import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1869,
  slug: "longer-contiguous-segments-of-ones-than-zeros",
  title: "Longer Contiguous Segments of Ones than Zeros",
  difficulty: "easy",
  url: "https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
