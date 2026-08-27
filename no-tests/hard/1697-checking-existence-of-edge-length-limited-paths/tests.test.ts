import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1697,
  slug: "checking-existence-of-edge-length-limited-paths",
  title: "Checking Existence of Edge Length Limited Paths",
  difficulty: "hard",
  url: "https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
