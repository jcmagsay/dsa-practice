import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1724,
  slug: "checking-existence-of-edge-length-limited-paths-ii",
  title: "Checking Existence of Edge Length Limited Paths II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
