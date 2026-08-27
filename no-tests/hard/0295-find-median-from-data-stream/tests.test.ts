import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 295,
  slug: "find-median-from-data-stream",
  title: "Find Median from Data Stream",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-median-from-data-stream/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
