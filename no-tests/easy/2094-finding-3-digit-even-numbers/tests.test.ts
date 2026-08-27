import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2094,
  slug: "finding-3-digit-even-numbers",
  title: "Finding 3-Digit Even Numbers",
  difficulty: "easy",
  url: "https://leetcode.com/problems/finding-3-digit-even-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
