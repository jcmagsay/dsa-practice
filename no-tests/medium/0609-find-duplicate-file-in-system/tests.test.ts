import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 609,
  slug: "find-duplicate-file-in-system",
  title: "Find Duplicate File in System",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-duplicate-file-in-system/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
