import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 359,
  slug: "logger-rate-limiter",
  title: "Logger Rate Limiter",
  difficulty: "easy",
  url: "https://leetcode.com/problems/logger-rate-limiter/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
