import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3442,
  slug: "maximum-difference-between-even-and-odd-frequency-i",
  title: "Maximum Difference Between Even and Odd Frequency I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
