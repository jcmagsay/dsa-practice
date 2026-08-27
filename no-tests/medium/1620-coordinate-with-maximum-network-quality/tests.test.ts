import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1620,
  slug: "coordinate-with-maximum-network-quality",
  title: "Coordinate With Maximum Network Quality",
  difficulty: "medium",
  url: "https://leetcode.com/problems/coordinate-with-maximum-network-quality/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
