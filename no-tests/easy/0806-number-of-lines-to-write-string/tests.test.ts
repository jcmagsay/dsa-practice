import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 806,
  slug: "number-of-lines-to-write-string",
  title: "Number of Lines To Write String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-lines-to-write-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
