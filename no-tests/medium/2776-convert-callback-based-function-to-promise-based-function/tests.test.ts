import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2776,
  slug: "convert-callback-based-function-to-promise-based-function",
  title: "Convert Callback Based Function to Promise Based Function",
  difficulty: "medium",
  url: "https://leetcode.com/problems/convert-callback-based-function-to-promise-based-function/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
