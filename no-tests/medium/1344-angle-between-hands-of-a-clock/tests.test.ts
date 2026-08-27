import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1344,
  slug: "angle-between-hands-of-a-clock",
  title: "Angle Between Hands of a Clock",
  difficulty: "medium",
  url: "https://leetcode.com/problems/angle-between-hands-of-a-clock/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
