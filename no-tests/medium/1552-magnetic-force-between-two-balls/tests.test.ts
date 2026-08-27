import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1552,
  slug: "magnetic-force-between-two-balls",
  title: "Magnetic Force Between Two Balls",
  difficulty: "medium",
  url: "https://leetcode.com/problems/magnetic-force-between-two-balls/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
