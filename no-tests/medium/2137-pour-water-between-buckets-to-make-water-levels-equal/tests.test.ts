import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2137,
  slug: "pour-water-between-buckets-to-make-water-levels-equal",
  title: "Pour Water Between Buckets to Make Water Levels Equal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
