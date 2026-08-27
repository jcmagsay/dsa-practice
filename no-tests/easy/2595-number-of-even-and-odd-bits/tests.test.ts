import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2595,
  slug: "number-of-even-and-odd-bits",
  title: "Number of Even and Odd Bits",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-even-and-odd-bits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
