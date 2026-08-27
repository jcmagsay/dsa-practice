import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2251,
  slug: "number-of-flowers-in-full-bloom",
  title: "Number of Flowers in Full Bloom",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-flowers-in-full-bloom/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
