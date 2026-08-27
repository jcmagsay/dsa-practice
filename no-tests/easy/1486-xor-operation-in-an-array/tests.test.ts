import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1486,
  slug: "xor-operation-in-an-array",
  title: "XOR Operation in an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/xor-operation-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
