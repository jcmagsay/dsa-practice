import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2721,
  slug: "execute-asynchronous-functions-in-parallel",
  title: "Execute Asynchronous Functions in Parallel",
  difficulty: "medium",
  url: "https://leetcode.com/problems/execute-asynchronous-functions-in-parallel/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
