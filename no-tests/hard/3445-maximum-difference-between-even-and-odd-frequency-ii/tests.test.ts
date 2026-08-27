import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3445,
  slug: "maximum-difference-between-even-and-odd-frequency-ii",
  title: "Maximum Difference Between Even and Odd Frequency II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
