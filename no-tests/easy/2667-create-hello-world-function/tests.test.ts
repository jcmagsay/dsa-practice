import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2667,
  slug: "create-hello-world-function",
  title: "Create Hello World Function",
  difficulty: "easy",
  url: "https://leetcode.com/problems/create-hello-world-function/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
