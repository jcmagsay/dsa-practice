import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2405,
  slug: "optimal-partition-of-string",
  title: "Optimal Partition of String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/optimal-partition-of-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
