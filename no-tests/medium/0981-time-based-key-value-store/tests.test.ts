import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 981,
  slug: "time-based-key-value-store",
  title: "Time Based Key-Value Store",
  difficulty: "medium",
  url: "https://leetcode.com/problems/time-based-key-value-store/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
