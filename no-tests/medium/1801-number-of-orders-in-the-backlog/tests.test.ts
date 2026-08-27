import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1801,
  slug: "number-of-orders-in-the-backlog",
  title: "Number of Orders in the Backlog",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-orders-in-the-backlog/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
