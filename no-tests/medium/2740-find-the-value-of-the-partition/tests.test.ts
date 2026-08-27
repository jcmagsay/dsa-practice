import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2740,
  slug: "find-the-value-of-the-partition",
  title: "Find the Value of the Partition",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-value-of-the-partition/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
