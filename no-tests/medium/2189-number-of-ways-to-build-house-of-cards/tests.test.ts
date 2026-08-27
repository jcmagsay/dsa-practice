import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2189,
  slug: "number-of-ways-to-build-house-of-cards",
  title: "Number of Ways to Build House of Cards",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
