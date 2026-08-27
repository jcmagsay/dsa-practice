import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2469,
  slug: "convert-the-temperature",
  title: "Convert the Temperature",
  difficulty: "easy",
  url: "https://leetcode.com/problems/convert-the-temperature/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
