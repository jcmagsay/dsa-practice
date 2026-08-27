import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2119,
  slug: "a-number-after-a-double-reversal",
  title: "A Number After a Double Reversal",
  difficulty: "easy",
  url: "https://leetcode.com/problems/a-number-after-a-double-reversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
