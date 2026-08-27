import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2722,
  slug: "join-two-arrays-by-id",
  title: "Join Two Arrays by ID",
  difficulty: "medium",
  url: "https://leetcode.com/problems/join-two-arrays-by-id/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
