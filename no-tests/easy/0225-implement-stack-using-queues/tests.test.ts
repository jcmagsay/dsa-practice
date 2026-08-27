import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 225,
  slug: "implement-stack-using-queues",
  title: "Implement Stack using Queues",
  difficulty: "easy",
  url: "https://leetcode.com/problems/implement-stack-using-queues/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
