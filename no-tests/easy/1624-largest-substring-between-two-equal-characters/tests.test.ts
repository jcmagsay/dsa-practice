import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1624,
  slug: "largest-substring-between-two-equal-characters",
  title: "Largest Substring Between Two Equal Characters",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-substring-between-two-equal-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
