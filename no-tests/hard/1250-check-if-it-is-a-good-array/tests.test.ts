import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1250,
  slug: "check-if-it-is-a-good-array",
  title: "Check If It Is a Good Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/check-if-it-is-a-good-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
