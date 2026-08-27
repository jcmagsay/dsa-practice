import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1515,
  slug: "best-position-for-a-service-centre",
  title: "Best Position for a Service Centre",
  difficulty: "hard",
  url: "https://leetcode.com/problems/best-position-for-a-service-centre/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
