import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1481,
  slug: "least-number-of-unique-integers-after-k-removals",
  title: "Least Number of Unique Integers after K Removals",
  difficulty: "medium",
  url: "https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
