import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 588,
  slug: "design-in-memory-file-system",
  title: "Design In-Memory File System",
  difficulty: "hard",
  url: "https://leetcode.com/problems/design-in-memory-file-system/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
