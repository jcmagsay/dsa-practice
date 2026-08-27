import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1310,
  slug: "xor-queries-of-a-subarray",
  title: "XOR Queries of a Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/xor-queries-of-a-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
