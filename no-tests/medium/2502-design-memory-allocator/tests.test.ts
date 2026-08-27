import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2502,
  slug: "design-memory-allocator",
  title: "Design Memory Allocator",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-memory-allocator/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
