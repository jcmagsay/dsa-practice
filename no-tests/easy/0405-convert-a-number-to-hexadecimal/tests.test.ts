import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 405,
  slug: "convert-a-number-to-hexadecimal",
  title: "Convert a Number to Hexadecimal",
  difficulty: "easy",
  url: "https://leetcode.com/problems/convert-a-number-to-hexadecimal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
