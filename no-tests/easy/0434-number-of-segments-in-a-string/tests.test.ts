import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 434,
  slug: "number-of-segments-in-a-string",
  title: "Number of Segments in a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-segments-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
