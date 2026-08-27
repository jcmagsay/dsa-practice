import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1631,
  slug: "path-with-minimum-effort",
  title: "Path With Minimum Effort",
  difficulty: "medium",
  url: "https://leetcode.com/problems/path-with-minimum-effort/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
