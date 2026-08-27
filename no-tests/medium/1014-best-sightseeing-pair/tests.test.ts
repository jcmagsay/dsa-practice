import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1014,
  slug: "best-sightseeing-pair",
  title: "Best Sightseeing Pair",
  difficulty: "medium",
  url: "https://leetcode.com/problems/best-sightseeing-pair/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
