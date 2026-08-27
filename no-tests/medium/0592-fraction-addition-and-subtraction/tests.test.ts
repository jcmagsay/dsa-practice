import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 592,
  slug: "fraction-addition-and-subtraction",
  title: "Fraction Addition and Subtraction",
  difficulty: "medium",
  url: "https://leetcode.com/problems/fraction-addition-and-subtraction/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
