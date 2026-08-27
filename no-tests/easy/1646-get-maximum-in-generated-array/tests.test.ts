import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1646,
  slug: "get-maximum-in-generated-array",
  title: "Get Maximum in Generated Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/get-maximum-in-generated-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
