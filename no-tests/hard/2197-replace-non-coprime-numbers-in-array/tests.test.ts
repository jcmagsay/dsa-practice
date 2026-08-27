import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2197,
  slug: "replace-non-coprime-numbers-in-array",
  title: "Replace Non-Coprime Numbers in Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/replace-non-coprime-numbers-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
