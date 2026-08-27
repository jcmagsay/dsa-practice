import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1756,
  slug: "design-most-recently-used-queue",
  title: "Design Most Recently Used Queue",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-most-recently-used-queue/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
