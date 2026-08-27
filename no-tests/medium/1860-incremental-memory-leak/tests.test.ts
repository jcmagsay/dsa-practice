import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1860,
  slug: "incremental-memory-leak",
  title: "Incremental Memory Leak",
  difficulty: "medium",
  url: "https://leetcode.com/problems/incremental-memory-leak/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
